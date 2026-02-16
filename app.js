// Objeto predefinido de respuestas
const responses = {
  hola: "¡Hola! ¿Cómo estás?",
  adios: "¡Adiós! Que tengas un buen día.",
  "como estas": "Estoy bien, gracias por preguntar. ¿Y tú?",
  "que puedes hacer": "Puedo responder a preguntas básicas. Prueba: hola, cómo estás, qué puedes hacer, adiós.",
  ayuda: "Puedes escribir: hola, cómo estás, qué puedes hacer, adiós.",
};

// Respuesta por defecto
const fallback =
  "No entendí eso 😅. Intenta: 'hola', 'cómo estás', 'qué puedes hacer' o 'adiós'.";

// Elementos del DOM
const messagesEl = document.getElementById("messages");
const form = document.getElementById("chatForm");
const input = document.getElementById("userInput");

// Util: hora sencilla
function getTime() {
  const d = new Date();
  const hh = String(d.getHours()).padStart(2, "0");
  const mm = String(d.getMinutes()).padStart(2, "0");
  return `${hh}:${mm}`;
}

// Normaliza: minúsculas + sin acentos + sin signos
function normalizeText(text) {
  return text
    .toLowerCase()
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // quita acentos
    .replace(/[¿?¡!.,;]/g, "") // quita signos comunes
    .replace(/\s+/g, " "); // espacios múltiples
}

// Crear burbuja de mensaje
function addMessage(text, who = "bot") {
  const bubble = document.createElement("div");
  bubble.className = `msg msg--${who}`;
  bubble.textContent = text;

  const meta = document.createElement("span");
  meta.className = "msg__meta";
  meta.textContent = `${who === "user" ? "Tú" : "Bot"} • ${getTime()}`;

  bubble.appendChild(meta);
  messagesEl.appendChild(bubble);

  // Auto-scroll
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

// Genera respuesta basada en el objeto
function getBotResponse(userText) {
  const key = normalizeText(userText);

  // match directo
  if (responses[key]) return responses[key];

  // match "contiene" (por si escriben frases más largas)
  const found = Object.keys(responses).find((k) => key.includes(k));
  if (found) return responses[found];

  return fallback;
}

// Enviar mensaje (usuario + bot)
function sendMessage() {
  const text = input.value.trim();
  if (!text) return;

  addMessage(text, "user");
  input.value = "";
  input.focus();

  // Simular "pensando"
  setTimeout(() => {
    const reply = getBotResponse(text);
    addMessage(reply, "bot");
  }, 350);
}

// Evento submit (botón o Enter)
form.addEventListener("submit", (e) => {
  e.preventDefault();
  sendMessage();
});

// Mensaje inicial
addMessage("¡Hola! Soy un chatbot simple. Escribe 'ayuda' para ver opciones.", "bot");
