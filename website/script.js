// This function sends the message to your Netlify server, NOT to Google directly
async function handleAIInteraction(userText) {
    const loading = document.getElementById('ai-loading');
    loading.classList.remove('hidden');
    
    try {
        const response = await fetch('/.netlify/functions/ai', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message: userText })
        });

        const data = await response.json();
        
        if (data.reply) {
            addMessage('bot', data.reply);
            const ut = new SpeechSynthesisUtterance(data.reply);
            ut.lang = 'hi-IN';
            window.speechSynthesis.speak(ut);
        }
    } catch (error) {
        addMessage('bot', "तकनीकी समस्या। कृपया पुनः प्रयास करें।");
    } finally {
        loading.classList.add('hidden');
    }
}

// UI Helpers
function toggleAssistant() { document.getElementById('ai-window').classList.toggle('hidden'); }

function addMessage(sender, text) {
    const box = document.getElementById('chat-messages');
    const div = document.createElement('div');
    div.className = sender === 'user' ? "bg-white p-3 self-end rounded-lg" : "bg-blue-600 text-white p-3 self-start rounded-lg";
    div.textContent = text;
    box.appendChild(div);
    box.scrollTop = box.scrollHeight;
}

function handleTextInput() {
    const input = document.getElementById('chat-input');
    if(input.value) {
        addMessage('user', input.value);
        handleAIInteraction(input.value);
        input.value = '';
    }
}