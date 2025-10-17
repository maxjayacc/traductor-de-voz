# 🎙️ Aplicación de Transcripción de Voz a Texto

Una aplicación web moderna y elegante que transcribe tu voz a texto en tiempo real utilizando la Web Speech API. Funciona completamente en el navegador, sin necesidad de servicios externos.

## ✨ Características

- ✅ **Transcripción en tiempo real** - Convierte tu voz a texto mientras hablas
- ✍️ **Puntuación automática** - Agrega comas, puntos y signos de interrogación inteligentemente
- 🌍 **Múltiples idiomas** - Soporte para español (varios dialectos), inglés, francés, alemán, italiano y portugués
- 🎨 **Interfaz moderna** - Diseño oscuro atractivo y responsivo
- 📋 **Copiar al portapapeles** - Copia fácilmente el texto transcrito
- 💾 **Descargar como archivo** - Guarda tu transcripción como archivo .txt
- ⌨️ **Atajos de teclado** - Controles rápidos con el teclado
- 🔄 **Grabación continua** - Graba por tiempo ilimitado

## 🚀 Instalación

### Requisitos previos
- Node.js (versión 14 o superior)
- npm (viene con Node.js)
- Navegador compatible: Chrome, Edge o Safari

### Pasos de instalación

1. **Clonar o descargar el proyecto**
   ```bash
   cd voz
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Iniciar el servidor**
   ```bash
   npm start
   ```

4. **Abrir en el navegador**
   ```
   http://localhost:3000
   ```

## 📖 Uso

### Iniciar la transcripción

1. Abre la aplicación en tu navegador
2. Selecciona tu idioma preferido del menú desplegable
3. Haz clic en "Iniciar Grabación" o presiona `Ctrl/Cmd + Space`
4. Permite el acceso al micrófono cuando se solicite
5. Comienza a hablar - el texto aparecerá en tiempo real

### Detener la transcripción

- Haz clic en "Detener" o presiona `Escape`
- También puedes presionar `Ctrl/Cmd + Space` nuevamente

### Funciones adicionales

- **Agregar Puntuación**: Haz clic en "✍️ Agregar Puntuación" para mejorar el texto con puntuación inteligente
- **Puntuación Automática**: Activa el checkbox para aplicar puntuación mientras transcribes
- **Copiar texto**: Haz clic en "Copiar Texto" o presiona `Ctrl/Cmd + C`
- **Descargar**: Haz clic en "Descargar" para guardar como archivo .txt
- **Limpiar**: Borra toda la transcripción actual

### 🎯 Puntuación Inteligente

La aplicación incluye un motor de puntuación que:

- ✅ Agrega **puntos y mayúsculas** al inicio de oraciones
- ✅ Detecta **preguntas** y agrega signos de interrogación (¿?)
- ✅ Inserta **comas** antes de conectores (pero, aunque, sin embargo, etc.)
- ✅ Formatea **enumeraciones** correctamente
- ✅ Divide **oraciones largas** en partes más legibles
- ✅ Funciona con **español e inglés**

**Modos de uso:**
1. **Manual**: Transcribe primero, luego haz clic en "Agregar Puntuación"
2. **Automático**: Activa el checkbox y la puntuación se aplicará en tiempo real

## ⌨️ Atajos de teclado

| Atajo | Acción |
|-------|--------|
| `Ctrl/Cmd + Space` | Iniciar/Detener grabación |
| `Escape` | Detener grabación |
| `Ctrl/Cmd + C` | Copiar texto transcrito |

## 🌐 Idiomas soportados

- 🇪🇸 Español (España)
- 🇲🇽 Español (México)
- 🇦🇷 Español (Argentina)
- 🇺🇸 English (US)
- 🇬🇧 English (UK)
- 🇫🇷 Français
- 🇩🇪 Deutsch
- 🇮🇹 Italiano
- 🇧🇷 Português (Brasil)

## 🔧 Tecnologías utilizadas

- **Backend**: Node.js + Express
- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **API**: Web Speech API (SpeechRecognition)

## 🌟 Características técnicas

- Reconocimiento de voz continuo sin límite de tiempo
- Resultados intermedios en tiempo real (texto gris)
- Resultados finales confirmados (texto blanco)
- Manejo robusto de errores
- Prevención de pérdida de datos al cerrar durante grabación
- Interfaz responsiva para móviles y escritorio

## ⚠️ Requisitos del navegador

Esta aplicación utiliza la Web Speech API que está disponible en:

- ✅ Google Chrome (recomendado)
- ✅ Microsoft Edge
- ✅ Safari (macOS/iOS)
- ❌ Firefox (soporte limitado)

**Nota**: Necesitas dar permiso de acceso al micrófono cuando el navegador lo solicite.

## 🐛 Solución de problemas

### El micrófono no funciona
- Verifica que hayas dado permiso al navegador para usar el micrófono
- Comprueba la configuración del sistema para asegurar que el micrófono esté habilitado
- Intenta reiniciar el navegador

### No se transcribe nada
- Asegúrate de hablar cerca del micrófono
- Verifica que el idioma seleccionado coincida con el que estás hablando
- Comprueba tu conexión a internet (necesaria para la Web Speech API)

### Error "navegador no soportado"
- Usa Google Chrome, Microsoft Edge o Safari
- Asegúrate de tener la última versión del navegador

## 📝 Comandos disponibles

```bash
# Iniciar servidor en modo normal
npm start

# Iniciar servidor con auto-recarga (desarrollo)
npm run dev
```

## 🔒 Privacidad

- La transcripción se procesa mediante la Web Speech API de Google
- No se almacenan datos en el servidor
- Todo el procesamiento ocurre en tu navegador
- Las transcripciones se mantienen solo en tu dispositivo

## 📄 Licencia

MIT License - Siéntete libre de usar y modificar este proyecto

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Siéntete libre de:
- Reportar bugs
- Sugerir nuevas características
- Mejorar la documentación
- Enviar pull requests

## 👨‍💻 Desarrollo

Para contribuir al proyecto:

1. Fork el repositorio
2. Crea una rama para tu feature (`git checkout -b feature/nueva-caracteristica`)
3. Commit tus cambios (`git commit -m 'Agregar nueva característica'`)
4. Push a la rama (`git push origin feature/nueva-caracteristica`)
5. Abre un Pull Request

## 🎯 Roadmap futuro

- [ ] Soporte para más idiomas
- [ ] Exportar en diferentes formatos (PDF, DOCX)
- [ ] Guardar transcripciones en el navegador (localStorage)
- [ ] Modo de dictado con comandos de voz
- [ ] Integración con servicios de IA para corrección y formato

---

**Hecho con ❤️ usando Web Speech API**

¿Preguntas o problemas? Abre un issue en el repositorio.

