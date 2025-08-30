(function() {
  // Create chat widget
  const chat = document.createElement('div');
  chat.id = 'chatbot-widget';
  chat.innerHTML = `
    <div id="chat-messages"></div>
    <form id="chat-form">
      <input type="text" id="chat-input" autocomplete="off" placeholder="Type a message..." />
      <button type="submit">Send</button>
    </form>`;
  document.body.appendChild(chat);
  // WebSocket over WSS (secure)
  const socket = new WebSocket('wss://your-domain.com/chat');
  socket.onmessage = (event) => {
    const msg = document.createElement('div');
    msg.className = 'bot-msg';
    msg.textContent = event.data;
    document.getElementById('chat-messages').appendChild(msg);
  };
  document.getElementById('chat-form').onsubmit = (e) => {
    e.preventDefault();
    const input = document.getElementById('chat-input');
    const userMsg = input.value;
    if (userMsg) {
      socket.send(userMsg);
      const msg = document.createElement('div');
      msg.className = 'user-msg';
      msg.textContent = userMsg;
      document.getElementById('chat-messages').appendChild(msg);
      input.value = '';
    }
  };
})();
