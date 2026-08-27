const form = document.querySelector('#chat-form');
const input = document.querySelector('#message-input');
const messages = document.querySelector('#messages');
const sendButton = form.querySelector('button');
const headers = { 'Content-Type': 'application/json', 'X-Demo-Api-Key': 'demo-client-key' };

function addMessage(text, type) { const item = document.createElement('article'); item.className = `message ${type}`; item.textContent = text; messages.append(item); messages.scrollTop = messages.scrollHeight; return item; }
async function send(message) {
  if (!message) return;
  addMessage(message, 'user'); input.value = ''; sendButton.disabled = true;
  const typing = document.createElement('div'); typing.className = 'typing'; typing.textContent = 'Banking Assistant is typing…'; messages.append(typing); messages.scrollTop = messages.scrollHeight;
  try { const response = await fetch('/api/chat', { method: 'POST', headers, body: JSON.stringify({ message }) }); const data = await response.json(); if (!response.ok) throw new Error(data.error || 'Unable to get a response.'); typing.remove(); addMessage(data.reply, 'bot'); }
  catch (error) { typing.remove(); addMessage(`Sorry, ${error.message}`, 'bot'); }
  finally { sendButton.disabled = false; input.focus(); }
}
form.addEventListener('submit', (event) => { event.preventDefault(); send(input.value.trim()); });
document.querySelectorAll('.quick button').forEach((button) => button.addEventListener('click', () => send(button.textContent)));
