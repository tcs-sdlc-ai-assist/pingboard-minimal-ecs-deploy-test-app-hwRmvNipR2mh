const express = require('express');
const path = require('path');

const app = express();
app.use(express.json());

// In-memory message store
let messages = [];

function getMessages() {
  return messages.slice(); // already newest-first
}

function addMessage(text) {
  if (!text || typeof text !== 'string' || text.trim() === '') {
    throw new Error('Text is required');
  }
  const msg = {
    id: String(Date.now()),
    text: text.trim(),
    createdAt: new Date().toISOString(),
  };
  messages.unshift(msg); // newest first
  return msg;
}

// Routes — MUST come before static/SPA middleware
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/api/messages', (req, res) => {
  res.json(getMessages());
});

app.post('/api/messages', (req, res) => {
  try {
    const msg = addMessage(req.body.text);
    res.json(msg); // 200 per LLD spec (not 201)
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Static file serving — serves built frontend from backend/public/
app.use(express.static(path.join(__dirname, 'public')));

// SPA fallback — AFTER routes and static
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const PORT = process.env.PORT || 80;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
