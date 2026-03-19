const form = document.getElementById('messageForm');
const input = document.getElementById('messageInput');
const list = document.getElementById('messageList');

// Function to fetch and display messages
async function loadMessages() {
  const res = await fetch('/messages');
  const messages = await res.json();
  list.innerHTML = '';
  messages.forEach(msg => {
    const li = document.createElement('li');
    li.textContent = msg;
    list.appendChild(li);
  });
}

// Load messages on page load
loadMessages();

// Handle form submission
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const message = input.value.trim();
  if (message === '') return;
  
  await fetch('/add-message', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message })
  });

  input.value = '';
  loadMessages();
});