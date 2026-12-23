const $ = (id) => document.getElementById(id);
const log = $("log");
const statusText = $("status");
const systemStatus = $("systemStatus");
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = null;
let listening = false;

function addLine(who, message) {
  const p = document.createElement("p");
  p.className = who === "YOU" ? "you" : "jarvis";
  p.textContent = `${who}: ${message}`;
  log.appendChild(p);
  log.scrollTop = log.scrollHeight;
}
function speak(message) {
  if (!("speechSynthesis" in window)) return;
  speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(message);
  utterance.rate = 1;
  utterance.pitch = 1;
  utterance.lang = "en-IN";
  speechSynthesis.speak(utterance);
}
function reply(message, shouldSpeak = true) {
  addLine("JARVIS", message);
  statusText.textContent = message;
  if (shouldSpeak) speak(message);
}
function processCommand(raw) {
  const command = raw.trim();
  if (!command) return;
  addLine("YOU", command);
  const c = command.toLowerCase();
  const now = new Date();

  if (/\b(time|clock)\b/.test(c)) {
    reply(`The time is ${now.toLocaleTimeString([], {hour:"numeric",minute:"2-digit"})}.`);
  } else if (/\b(date|day|today)\b/.test(c)) {
    reply(`Today is ${now.toLocaleDateString("en-IN", {weekday:"long",year:"numeric",month:"long",day:"numeric"})}.`);
  } else if (/\b(open|launch)\s+(youtube|you tube)\b/.test(c)) {
    reply("Opening YouTube.");
    window.open("https://www.youtube.com", "_blank", "noopener");
  } else if (/\b(open|launch)\s+(google)\b/.test(c)) {
    reply("Opening Google.");
    window.open("https://www.google.com", "_blank", "noopener");
  } else if (/\b(joke|make me laugh)\b/.test(c)) {
    reply("Why did the computer go to the doctor? Because it had a virus.");
  } else if (/\b(hello|hi|hey)\b/.test(c)) {
    reply("Hello. JARVIS is online and ready.");
  } else if (/\b(help|commands)\b/.test(c)) {
    reply("I can tell the time and date, tell a joke, and open YouTube or Google. You can also type any command in the box.");
  } else if (/\b(stop|quiet|be quiet)\b/.test(c)) {
    speechSynthesis?.cancel();
    reply("Voice output stopped.", false);
  } else {
    reply("I don't know that command yet. Try Help to hear the commands I support.");
  }
}
function startListening() {
  if (!SpeechRecognition) {
    reply("Voice recognition is not supported in this browser. Please use Chrome on Android, or type your command.");
    return;
  }
  if (listening) { recognition.stop(); return; }
  recognition = new SpeechRecognition();
  recognition.lang = "en-IN";
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;
  recognition.onstart = () => {
    listening = true;
    systemStatus.textContent = "LISTENING";
    statusText.textContent = "Listening…";
    $("listen").textContent = "🎙 LISTENING…";
  };
  recognition.onresult = (event) => processCommand(event.results[0][0].transcript);
  recognition.onerror = (event) => {
    statusText.textContent = `Voice input issue: ${event.error}. You can type instead.`;
  };
  recognition.onend = () => {
    listening = false;
    systemStatus.textContent = "SYSTEM READY";
    $("listen").textContent = "🎙 TALK TO JARVIS";
  };
  recognition.start();
}
$("listen").addEventListener("click", startListening);
$("stop").addEventListener("click", () => {
  if (listening && recognition) recognition.stop();
  if ("speechSynthesis" in window) speechSynthesis.cancel();
  statusText.textContent = "Voice output stopped.";
});
$("manual").addEventListener("submit", (event) => {
  event.preventDefault();
  processCommand($("command").value);
  $("command").value = "";
});
$("clear").addEventListener("click", () => { log.replaceChildren(); });
document.querySelectorAll("[data-command]").forEach(button => {
  button.addEventListener("click", () => processCommand(button.dataset.command));
});
$("greeting").textContent = `Good ${new Date().getHours() < 12 ? "morning" : new Date().getHours() < 17 ? "afternoon" : "evening"}.`;
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {}));
}
