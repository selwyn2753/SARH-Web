const express = require('express');
const app = express();
const PORT = 3000;

// Serve static files from public folder
app.use(express.static('public'));

// Parse form data
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Store messages in memory
let messages = [];

// Endpoint to add a new message
app.post('/add-message', (req, res) => {
  const { message } = req.body;
  if (message && message.trim() !== '') {
    messages.push(message.trim());
  }
  res.redirect('/');
});

// Endpoint to get all messages
app.get('/messages', (req, res) => {
  res.json(messages);
});

// Start the server
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));