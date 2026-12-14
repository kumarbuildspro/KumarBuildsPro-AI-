
const API_URL = "https://kumarbuildspro-ai-backend.onrender.com";

const chatBox = document.getElementById("chatBox");
const userInput = document.getElementById("userInput");

function addMessage(message, sender) {
  const div = document.createElement("div");

  div.className = "message " + sender;
  div.textContent = message;

  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight;
}

async function sendMessage() {
  const message = userInput.value.trim();

  if (!message) return;

  addMessage(message, "user");
  userInput.value = "";

  const loading = document.createElement("div");
  loading.className = "message bot";
  loading.textContent = "KumarBuildsPro AI is thinking...";
  chatBox.appendChild(loading);

  try {
    const response = await fetch(API_URL + "/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ message: message })
    });

    const data = await response.json();

    loading.remove();

    if (!response.ok) {
      throw new Error(data.error || "Server error");
    }

    addMessage(data.reply, "bot");

  } catch (error) {
    loading.remove();
    addMessage(
      "Connection error! Please try again.",
      "bot"
    );

    console.error(error);
  }
}

function newChat() {
  chatBox.innerHTML = "";

  addMessage(
    "Welcome to KumarBuildsPro AI! How can I help you?",
    "bot"
  );
}

userInput.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    sendMessage();
  }
});
