function sendMessage() {

    let input = document.getElementById("userInput");
    let message = input.value.trim();

    if (message === "") return;

    let chatBox = document.getElementById("chatBox");

    let userMessage = document.createElement("div");
    userMessage.className = "message user";
    userMessage.textContent = message;

    chatBox.appendChild(userMessage);
    input.value = "";

    let typing = document.createElement("div");
    typing.className = "message bot typing";
    typing.textContent = "AI is typing...";

    chatBox.appendChild(typing);

    chatBox.scrollTop = chatBox.scrollHeight;

    setTimeout(function() {

        let text = message.toLowerCase();
        let reply = "";

        if (text.includes("hello") || text.includes("hi")) {
            reply = "Hello! Welcome to KumarBuildsPro AI.";
        }
        else if (text.includes("name")) {
            reply = "My name is KumarBuildsPro AI.";
        }
        else if (text.includes("html")) {
            reply = "HTML is used to create web pages.";
        }
        else if (text.includes("css")) {
            reply = "CSS is used to design web pages.";
        }
        else if (text.includes("javascript")) {
            reply = "JavaScript makes websites interactive.";
        }
        else {
            reply = "I am learning! Please ask about HTML, CSS or JavaScript.";
        }

        typing.textContent = reply;
        typing.classList.remove("typing");

        chatBox.scrollTop = chatBox.scrollHeight;

    }, 1000);
}

function newChat() {

    let chatBox = document.getElementById("chatBox");

    chatBox.innerHTML = `
        <div class="message bot">
            Hello! Welcome to KumarBuildsPro AI.
            How can I help you?
        </div>
    `;

}

document.getElementById("userInput").addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        sendMessage();
    }

});
