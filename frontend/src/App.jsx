import React, { useState, useEffect } from 'react';

const styles = {
  container: {
    maxWidth: '640px',
    margin: '0 auto',
    padding: '24px 16px',
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    color: '#1a1a1a',
  },
  heading: {
    fontSize: '2rem',
    fontWeight: 700,
    marginBottom: '24px',
    textAlign: 'center',
  },
  form: {
    display: 'flex',
    gap: '8px',
    marginBottom: '16px',
  },
  input: {
    flex: 1,
    padding: '10px 12px',
    fontSize: '1rem',
    border: '1px solid #ccc',
    borderRadius: '6px',
    outline: 'none',
  },
  button: {
    padding: '10px 20px',
    fontSize: '1rem',
    fontWeight: 600,
    color: '#fff',
    backgroundColor: '#3b82f6',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
  },
  buttonDisabled: {
    padding: '10px 20px',
    fontSize: '1rem',
    fontWeight: 600,
    color: '#fff',
    backgroundColor: '#93c5fd',
    border: 'none',
    borderRadius: '6px',
    cursor: 'not-allowed',
  },
  error: {
    padding: '10px 12px',
    marginBottom: '16px',
    backgroundColor: '#fef2f2',
    color: '#b91c1c',
    border: '1px solid #fecaca',
    borderRadius: '6px',
    fontSize: '0.875rem',
  },
  loading: {
    textAlign: 'center',
    color: '#6b7280',
    padding: '16px 0',
    fontSize: '0.875rem',
  },
  list: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
  },
  listItem: {
    padding: '12px 14px',
    marginBottom: '8px',
    backgroundColor: '#f9fafb',
    border: '1px solid #e5e7eb',
    borderRadius: '6px',
  },
  messageText: {
    margin: '0 0 4px 0',
    fontSize: '1rem',
    lineHeight: 1.5,
  },
  messageDate: {
    margin: 0,
    fontSize: '0.75rem',
    color: '#6b7280',
  },
  empty: {
    textAlign: 'center',
    color: '#9ca3af',
    padding: '32px 0',
    fontSize: '0.875rem',
  },
};

function formatDate(isoString) {
  try {
    const date = new Date(isoString);
    return date.toLocaleString();
  } catch {
    return isoString;
  }
}

function App() {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  async function fetchMessages() {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/messages');
      if (!response.ok) {
        throw new Error('Failed to load messages');
      }
      const data = await response.json();
      setMessages(data);
    } catch (err) {
      setError(err.message || 'An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchMessages();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();

    if (!text || text.trim() === '') {
      return;
    }

    setError(null);
    setLoading(true);
    try {
      const response = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: text.trim() }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to send message');
      }

      setText('');
      await fetchMessages();
    } catch (err) {
      setError(err.message || 'An unexpected error occurred');
      setLoading(false);
    }
  }

  const isSendDisabled = !text.trim() || loading;

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>PingBoard</h1>

      <form style={styles.form} onSubmit={handleSubmit}>
        <input
          style={styles.input}
          type="text"
          placeholder="Type a message…"
          value={text}
          onChange={(e) => setText(e.target.value)}
          aria-label="Message text"
        />
        <button
          type="submit"
          style={isSendDisabled ? styles.buttonDisabled : styles.button}
          disabled={isSendDisabled}
        >
          Send
        </button>
      </form>

      {error && <div style={styles.error}>{error}</div>}

      {loading && <p style={styles.loading}>Loading…</p>}

      {!loading && messages.length === 0 && (
        <p style={styles.empty}>No messages yet. Be the first to post!</p>
      )}

      {messages.length > 0 && (
        <ul style={styles.list}>
          {messages.map((msg) => (
            <li key={msg.id} style={styles.listItem}>
              <p style={styles.messageText}>{msg.text}</p>
              <p style={styles.messageDate}>{formatDate(msg.createdAt)}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
