JARVIS Android Web App — starter build

WHAT IT DOES
- Voice input in supported browsers (Chrome on Android is recommended).
- Spoken responses using the browser's speech synthesis.
- Text commands and quick-command buttons.
- Tells the current time/date, tells a simple joke, and opens YouTube/Google.
- Can be installed as a home-screen web app when hosted over HTTPS.

RUN IT
1. Extract this ZIP.
2. Put the files on a static HTTPS host (for example, a trusted static-site host).
3. Open the hosted index.html in Chrome on your Android phone.
4. Allow microphone permission when prompted.
5. In Chrome's menu, choose "Add to Home screen" or "Install app" if offered.

IMPORTANT
This is a working starter assistant, not a full conversational AI yet.
A real AI brain needs a backend server that keeps the API key private. Do NOT put a secret API key in app.js or any browser file. The next upgrade is to connect app.js to your own authenticated backend endpoint.
Voice recognition availability depends on browser support and internet connection.
