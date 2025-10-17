// ========================================
// MOTOR DE PUNTUACIÓN AUTOMÁTICA
// ========================================

/**
 * Agrega puntuación básica al texto usando reglas lingüísticas
 * Funciona con español e inglés
 */
function addBasicPunctuation(text) {
    if (!text || text.trim().length === 0) return text;
    
    let result = text.trim();
    
    // Normalizar espacios
    result = result.replace(/\s+/g, ' ');
    
    // Convertir a minúsculas excepto la primera letra
    result = result.charAt(0).toUpperCase() + result.slice(1).toLowerCase();
    
    // Palabras que indican inicio de pregunta (español e inglés)
    const questionWords = [
        'qué', 'quién', 'quiénes', 'cuándo', 'dónde', 'cómo', 'cuál', 'cuáles', 'por qué', 'para qué',
        'what', 'who', 'when', 'where', 'why', 'how', 'which', 'whose'
    ];
    
    // Conectores que requieren coma antes
    const commaConnectors = [
        'pero', 'aunque', 'sin embargo', 'no obstante', 'además', 'también', 'asimismo',
        'entonces', 'por lo tanto', 'por eso', 'por ejemplo', 'es decir', 'o sea',
        'but', 'however', 'although', 'though', 'therefore', 'moreover', 'furthermore',
        'for example', 'that is', 'in other words'
    ];
    
    // Palabras de transición que requieren coma después
    const transitionWords = [
        'primero', 'segundo', 'tercero', 'finalmente', 'por último', 'en primer lugar',
        'first', 'second', 'third', 'finally', 'lastly', 'firstly', 'secondly'
    ];
    
    // Agregar punto al final si no existe
    if (!result.match(/[.!?]$/)) {
        result += '.';
    }
    
    // Detectar y marcar preguntas
    questionWords.forEach(word => {
        const regex = new RegExp(`\\b${word}\\b`, 'gi');
        result = result.replace(regex, (match, offset) => {
            // Si está al inicio de una oración o después de un punto
            if (offset === 0 || result[offset - 2] === '.') {
                return match;
            }
            return match;
        });
    });
    
    // Agregar signos de interrogación a preguntas
    questionWords.forEach(word => {
        const regex = new RegExp(`(^|\\. )${word}\\b([^.!?]*?)\\.`, 'gi');
        result = result.replace(regex, (match, prefix, content) => {
            return `${prefix}¿${word}${content}?`;
        });
    });
    
    // Agregar comas antes de conectores
    commaConnectors.forEach(connector => {
        const regex = new RegExp(`\\s${connector}\\s`, 'gi');
        result = result.replace(regex, (match) => {
            return `, ${connector.toLowerCase()} `;
        });
    });
    
    // Agregar comas después de palabras de transición al inicio
    transitionWords.forEach(word => {
        const regex = new RegExp(`(^|\\. )${word}\\s`, 'gi');
        result = result.replace(regex, (match, prefix) => {
            return `${prefix}${word},`;
        });
    });
    
    // Dividir oraciones largas (más de 15 palabras)
    result = splitLongSentences(result);
    
    // Capitalizar después de puntos
    result = capitalizeAfterPunctuation(result);
    
    // Limpiar espacios dobles y espacios antes de puntuación
    result = result.replace(/\s+/g, ' ');
    result = result.replace(/\s+([.,!?;:])/g, '$1');
    result = result.replace(/([.,!?;:])\s*/g, '$1 ');
    result = result.trim();
    
    return result;
}

/**
 * Divide oraciones muy largas en oraciones más pequeñas
 */
function splitLongSentences(text) {
    const sentences = text.split(/([.!?]+\s*)/);
    let result = '';
    
    sentences.forEach(sentence => {
        if (sentence.match(/[.!?]/)) {
            result += sentence;
            return;
        }
        
        const words = sentence.trim().split(/\s+/);
        if (words.length > 20) {
            // Buscar punto lógico para dividir
            const midPoint = Math.floor(words.length / 2);
            let splitPoint = -1;
            
            // Buscar conectores cerca del punto medio
            for (let i = midPoint - 3; i < midPoint + 3 && i < words.length; i++) {
                if (i > 0 && ['y', 'o', 'que', 'cuando', 'and', 'or', 'that', 'when'].includes(words[i].toLowerCase())) {
                    splitPoint = i;
                    break;
                }
            }
            
            if (splitPoint > 0) {
                const firstPart = words.slice(0, splitPoint).join(' ');
                const secondPart = words.slice(splitPoint).join(' ');
                result += firstPart + '. ' + secondPart.charAt(0).toUpperCase() + secondPart.slice(1);
            } else {
                result += sentence;
            }
        } else {
            result += sentence;
        }
    });
    
    return result;
}

/**
 * Capitaliza la primera letra después de puntuación
 */
function capitalizeAfterPunctuation(text) {
    return text.replace(/([.!?]\s+)([a-z])/g, (match, punct, letter) => {
        return punct + letter.toUpperCase();
    });
}

/**
 * Mejora la puntuación detectando pausas y entonación
 * (Versión avanzada - requeriría análisis de audio)
 */
function addAdvancedPunctuation(text) {
    let result = addBasicPunctuation(text);
    
    // Detectar enumeraciones
    result = detectEnumerations(result);
    
    // Detectar citas o diálogos
    result = detectQuotes(result);
    
    return result;
}

/**
 * Detecta y formatea enumeraciones
 */
function detectEnumerations(text) {
    // Detectar patrones como "primero... segundo... tercero..."
    const enumerationPattern = /(primero|segundo|tercero|cuarto|quinto|first|second|third|fourth|fifth)/gi;
    return text.replace(enumerationPattern, (match, offset, string) => {
        // Agregar coma después si no existe
        if (string[offset + match.length] !== ',') {
            return match + ',';
        }
        return match;
    });
}

/**
 * Detecta posibles citas o diálogos
 */
function detectQuotes(text) {
    // Detectar patrones como "dijo" "dice" "respondió"
    const quoteIndicators = ['dijo', 'dice', 'respondió', 'contestó', 'preguntó', 'said', 'says', 'replied', 'answered', 'asked'];
    
    quoteIndicators.forEach(indicator => {
        const regex = new RegExp(`${indicator}\\s+([^.]+)`, 'gi');
        text = text.replace(regex, (match, content) => {
            return `${indicator}: "${content.trim()}"`;
        });
    });
    
    return text;
}

/**
 * Formatea números y cifras
 */
function formatNumbers(text) {
    // Convertir palabras numéricas a dígitos (opcional)
    const numberWords = {
        'cero': '0', 'uno': '1', 'dos': '2', 'tres': '3', 'cuatro': '4',
        'cinco': '5', 'seis': '6', 'siete': '7', 'ocho': '8', 'nueve': '9',
        'diez': '10',
        'zero': '0', 'one': '1', 'two': '2', 'three': '3', 'four': '4',
        'five': '5', 'six': '6', 'seven': '7', 'eight': '8', 'nine': '9',
        'ten': '10'
    };
    
    Object.keys(numberWords).forEach(word => {
        const regex = new RegExp(`\\b${word}\\b`, 'gi');
        text = text.replace(regex, numberWords[word]);
    });
    
    return text;
}

/**
 * Aplica todas las mejoras de puntuación
 */
function enhancePunctuation(text, options = {}) {
    const {
        useAdvanced = true,
        formatNumbers = false,
        language = 'es'
    } = options;
    
    if (!text || text.trim().length === 0) return text;
    
    let result = text;
    
    if (useAdvanced) {
        result = addAdvancedPunctuation(result);
    } else {
        result = addBasicPunctuation(result);
    }
    
    if (formatNumbers) {
        result = formatNumbers(result);
    }
    
    return result;
}

// Exportar funciones para uso en otros archivos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        addBasicPunctuation,
        addAdvancedPunctuation,
        enhancePunctuation,
        formatNumbers
    };
}

