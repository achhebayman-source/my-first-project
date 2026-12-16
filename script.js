
const form = document.getElementById("chatForm");
const input = document.getElementById("messageInput");
const messages = document.getElementById("messages");
const welcome = document.getElementById("welcome");
const sendBtn = document.getElementById("sendBtn");

function addMessage(text, type) {
  const div = document.createElement("div");
  div.className = "message " + type;
  div.textContent = text;
  messages.appendChild(div);
  div.scrollIntoView({ behavior: "smooth", block: "end" });
}

async function sendMessage(message) {
  if (!message.trim()) return;

  welcome.style.display = "none";
  addMessage(message, "user");

  input.value = "";
  sendBtn.disabled = true;
  sendBtn.textContent = "En cours...";

  const loading = document.createElement("div");
  loading.className = "message ai";
  loading.textContent = "StudyPro AI réfléchit...";
  messages.appendChild(loading);

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ message })
    });

    const data = await response.json();
    loading.remove();

    if (!response.ok) {
      throw new Error(data.error || "Erreur du serveur.");
    }

    addMessage(data.answer || "Aucune réponse reçue.", "ai");

  } catch (error) {
    loading.remove();
    addMessage(error.message || "Impossible de contacter StudyPro AI.", "ai");
  } finally {
    sendBtn.disabled = false;
    sendBtn.textContent = "Envoyer ➤";
    input.focus();
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  sendMessage(input.value);
});

function newChat() {
  messages.replaceChildren();
  welcome.style.display = "block";
}

function askSubject(subject) {
  input.value = "Aide-moi à étudier la matière : " + subject;
  input.focus();
}
