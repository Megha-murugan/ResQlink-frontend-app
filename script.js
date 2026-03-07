function getAIResponse() {
    const userInput = document.getElementById("userQuery").value.toLowerCase();
    const aiResponseElement = document.getElementById("aiResponse");

    const responses = {
        "hi": "👋 Hi! How can I assist you today?",
        "hello": "😊 Hello! Need any disaster safety tips?",
        "how are you": "🤖 I'm always here to help!",
        "earthquake": "🛑 If you're indoors, stay there! Drop, Cover, and Hold On.",
        "flood": "🌊 Move to higher ground. Avoid walking in floodwaters.",
        "wildfire": "🔥 Evacuate if instructed. Close windows to prevent smoke inhalation.",
        "hurricane": "🌪 Secure outdoor objects and stay indoors.",
        "emergency kit": "🛠 Pack water, food, flashlight, and first-aid supplies.",
        "evacuation": "🚨 Plan two exit routes and practice evacuation drills.",
        "thanks": "😊 You're welcome! Stay safe.",
        "bye": "👋 Goodbye! Stay prepared."
    };

    let response = responses[userInput] || "🤔 I’m not sure. Try asking about disasters like 'earthquake' or 'flood'.";

    aiResponseElement.innerHTML = `<span class="bot-text">${response}</span>`;
    aiResponseElement.style.opacity = 1;

    document.getElementById("userQuery").value = "";

    setTimeout(() => {
        aiResponseElement.style.opacity = 0;
    }, 5000);
}

// Voice Recognition (Without Speech Output)
const voiceBtn = document.getElementById("voice-btn");

voiceBtn.addEventListener("click", () => {
    let recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
    recognition.start();

    recognition.onresult = function(event) {
        let transcript = event.results[0][0].transcript.toLowerCase();
        document.getElementById("userQuery").value = transcript;
        getAIResponse();
    };

    recognition.onerror = function() {
        document.getElementById("aiResponse").innerHTML = `<span class="bot-text">⚠️ Sorry, I didn't catch that. Try again!</span>`;
        document.getElementById("aiResponse").style.opacity = 1;
    };
});
