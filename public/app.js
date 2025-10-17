// Elementos del DOM
const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const clearBtn = document.getElementById('clearBtn');
const copyBtn = document.getElementById('copyBtn');
const downloadBtn = document.getElementById('downloadBtn');
const punctuateBtn = document.getElementById('punctuateBtn');
const autoPunctuateCheckbox = document.getElementById('autoPunctuate');
const interimResult = document.getElementById('interimResult');
const finalResult = document.getElementById('finalResult');
const statusDot = document.getElementById('statusDot');
const statusText = document.getElementById('statusText');
const languageSelect = document.getElementById('languageSelect');

// Variables de reconocimiento de voz
let recognition;
let isRecording = false;
let finalTranscript = '';
let autoPunctuate = false;

// Verificar compatibilidad del navegador
function checkBrowserCompatibility() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
        alert('❌ Tu navegador no soporta reconocimiento de voz. Por favor usa Chrome, Edge o Safari.');
        startBtn.disabled = true;
        return false;
    }
    return true;
}

// Inicializar reconocimiento de voz
function initRecognition() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    recognition = new SpeechRecognition();
    
    // Configuración
    recognition.continuous = true; // Grabación continua
    recognition.interimResults = true; // Resultados intermedios
    recognition.lang = languageSelect.value; // Idioma seleccionado
    recognition.maxAlternatives = 1;
    
    // Evento: resultado de reconocimiento
    recognition.onresult = (event) => {
        let interimTranscript = '';
        
        for (let i = event.resultIndex; i < event.results.length; i++) {
            const transcript = event.results[i][0].transcript;
            
            if (event.results[i].isFinal) {
                finalTranscript += transcript + ' ';
                // Aplicar puntuación automática si está habilitada
                if (autoPunctuate) {
                    finalResult.textContent = enhancePunctuation(finalTranscript);
                } else {
                    finalResult.textContent = finalTranscript;
                }
            } else {
                interimTranscript += transcript;
            }
        }
        
        interimResult.textContent = interimTranscript;
    };
    
    // Evento: inicio de reconocimiento
    recognition.onstart = () => {
        isRecording = true;
        updateUI('recording');
        console.log('🎙️ Reconocimiento de voz iniciado');
    };
    
    // Evento: fin de reconocimiento
    recognition.onend = () => {
        if (isRecording) {
            // Si todavía está grabando, reiniciar automáticamente
            try {
                recognition.start();
            } catch (error) {
                console.log('Error al reiniciar:', error);
                stopRecording();
            }
        } else {
            updateUI('ready');
            console.log('⏹️ Reconocimiento de voz detenido');
        }
    };
    
    // Evento: error
    recognition.onerror = (event) => {
        console.error('Error de reconocimiento:', event.error);
        
        let errorMessage = '';
        switch (event.error) {
            case 'no-speech':
                errorMessage = 'No se detectó voz. Intenta hablar más cerca del micrófono.';
                break;
            case 'audio-capture':
                errorMessage = 'No se pudo acceder al micrófono. Verifica los permisos.';
                break;
            case 'not-allowed':
                errorMessage = 'Permiso denegado para usar el micrófono.';
                stopRecording();
                break;
            case 'network':
                errorMessage = 'Error de red. Verifica tu conexión a internet.';
                break;
            default:
                errorMessage = `Error: ${event.error}`;
        }
        
        if (errorMessage && event.error !== 'no-speech') {
            updateStatus(errorMessage);
            if (event.error === 'not-allowed' || event.error === 'audio-capture') {
                stopRecording();
            }
        }
    };
}

// Iniciar grabación
function startRecording() {
    if (!recognition) {
        initRecognition();
    }
    
    try {
        recognition.lang = languageSelect.value; // Actualizar idioma
        recognition.start();
        isRecording = true;
    } catch (error) {
        console.error('Error al iniciar:', error);
    }
}

// Detener grabación
function stopRecording() {
    if (recognition && isRecording) {
        isRecording = false;
        recognition.stop();
        interimResult.textContent = '';
        updateUI('ready');
    }
}

// Limpiar transcripción
function clearTranscription() {
    finalTranscript = '';
    finalResult.textContent = '';
    interimResult.textContent = '';
    updateStatus('Transcripción limpiada');
}

// Copiar texto al portapapeles
async function copyToClipboard() {
    const text = finalResult.textContent.trim();
    
    if (!text) {
        updateStatus('No hay texto para copiar');
        return;
    }
    
    try {
        await navigator.clipboard.writeText(text);
        updateStatus('✅ Texto copiado al portapapeles');
        
        // Animación del botón
        copyBtn.style.transform = 'scale(0.95)';
        setTimeout(() => {
            copyBtn.style.transform = 'scale(1)';
        }, 150);
    } catch (error) {
        console.error('Error al copiar:', error);
        updateStatus('❌ Error al copiar texto');
    }
}

// Descargar transcripción como archivo de texto
function downloadTranscription() {
    const text = finalResult.textContent.trim();
    
    if (!text) {
        updateStatus('No hay texto para descargar');
        return;
    }
    
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    
    const date = new Date().toISOString().split('T')[0];
    link.href = url;
    link.download = `transcripcion_${date}.txt`;
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    URL.revokeObjectURL(url);
    updateStatus('✅ Archivo descargado');
}

// Agregar puntuación al texto actual
function applyPunctuation() {
    if (!finalTranscript || finalTranscript.trim().length === 0) {
        updateStatus('No hay texto para puntuar');
        return;
    }
    
    // Aplicar puntuación avanzada
    const punctuatedText = enhancePunctuation(finalTranscript, {
        useAdvanced: true,
        formatNumbers: false,
        language: languageSelect.value.split('-')[0]
    });
    
    finalResult.textContent = punctuatedText;
    finalTranscript = punctuatedText;
    
    updateStatus('✅ Puntuación agregada');
    
    // Animación del botón
    punctuateBtn.style.transform = 'scale(0.95)';
    setTimeout(() => {
        punctuateBtn.style.transform = 'scale(1)';
    }, 150);
}

// Toggle puntuación automática
function toggleAutoPunctuation() {
    autoPunctuate = autoPunctuateCheckbox.checked;
    
    if (autoPunctuate) {
        updateStatus('✅ Puntuación automática activada');
        // Aplicar puntuación al texto existente
        if (finalTranscript && finalTranscript.trim().length > 0) {
            applyPunctuation();
        }
    } else {
        updateStatus('Puntuación automática desactivada');
    }
}

// Actualizar interfaz de usuario
function updateUI(state) {
    switch (state) {
        case 'recording':
            startBtn.disabled = true;
            stopBtn.disabled = false;
            startBtn.classList.add('recording');
            statusDot.classList.add('recording');
            statusDot.classList.remove('ready');
            updateStatus('🎙️ Grabando... Habla ahora');
            languageSelect.disabled = true;
            break;
            
        case 'ready':
            startBtn.disabled = false;
            stopBtn.disabled = true;
            startBtn.classList.remove('recording');
            statusDot.classList.remove('recording');
            statusDot.classList.add('ready');
            updateStatus('Listo para grabar');
            languageSelect.disabled = false;
            break;
    }
}

// Actualizar mensaje de estado
function updateStatus(message) {
    statusText.textContent = message;
}

// Event Listeners
startBtn.addEventListener('click', startRecording);
stopBtn.addEventListener('click', stopRecording);
clearBtn.addEventListener('click', clearTranscription);
copyBtn.addEventListener('click', copyToClipboard);
downloadBtn.addEventListener('click', downloadTranscription);
punctuateBtn.addEventListener('click', applyPunctuation);
autoPunctuateCheckbox.addEventListener('change', toggleAutoPunctuation);

// Cambio de idioma durante la grabación
languageSelect.addEventListener('change', () => {
    if (isRecording) {
        // Reiniciar con nuevo idioma
        stopRecording();
        setTimeout(() => {
            startRecording();
        }, 100);
    }
});

// Atajos de teclado
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + Space: Iniciar/Detener grabación
    if ((e.ctrlKey || e.metaKey) && e.code === 'Space') {
        e.preventDefault();
        if (isRecording) {
            stopRecording();
        } else {
            startRecording();
        }
    }
    
    // Ctrl/Cmd + C: Copiar (cuando no hay selección)
    if ((e.ctrlKey || e.metaKey) && e.key === 'c' && window.getSelection().toString() === '') {
        e.preventDefault();
        copyToClipboard();
    }
    
    // Escape: Detener grabación
    if (e.key === 'Escape' && isRecording) {
        stopRecording();
    }
});

// Inicialización
window.addEventListener('load', () => {
    if (checkBrowserCompatibility()) {
        updateUI('ready');
        console.log('✅ Aplicación lista');
        
        // Mostrar atajos de teclado en consola
        console.log('⌨️ Atajos de teclado:');
        console.log('  • Ctrl/Cmd + Space: Iniciar/Detener grabación');
        console.log('  • Escape: Detener grabación');
        console.log('  • Ctrl/Cmd + C: Copiar texto');
    }
});

// Prevenir que el navegador cierre durante la grabación
window.addEventListener('beforeunload', (e) => {
    if (isRecording) {
        e.preventDefault();
        e.returnValue = '¿Estás seguro de que quieres salir? La grabación está en curso.';
    }
});

