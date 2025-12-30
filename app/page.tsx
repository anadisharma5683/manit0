'use client';

import { useState } from 'react';

type ModerationResult = {
  isOffensive: boolean;
  senderView: string;
  receiverView: string;
};

export default function Home() {
  const [input, setInput] = useState('');
  const [result, setResult] = useState<ModerationResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    if (!input.trim()) return;

    setLoading(true);
    setError('');
    setResult(null);

    try {
      const res = await fetch('/api/moderate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: input }),
      });

      if (!res.ok) throw new Error('Moderation failed');

      const data = await res.json();
      setResult(data);
    } catch (err) {
      setError('Failed to moderate content. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div style={{ 
      maxWidth: '1200px', 
      margin: '0 auto', 
      padding: '40px 20px',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      <h1 style={{ textAlign: 'center', marginBottom: '10px' }}>
        AI Content Moderation
      </h1>
      <p style={{ 
        textAlign: 'center', 
        color: '#666', 
        marginBottom: '30px',
        fontSize: '14px'
      }}>
        Type a message to see how offensive content is moderated
      </p>

      <div style={{ marginBottom: '30px' }}>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Type your message here..."
          disabled={loading}
          style={{
            width: '100%',
            minHeight: '100px',
            padding: '12px',
            fontSize: '16px',
            border: '2px solid #ddd',
            borderRadius: '8px',
            marginBottom: '12px',
            resize: 'vertical',
            fontFamily: 'inherit',
            boxSizing: 'border-box'
          }}
        />
        <button
          onClick={handleSubmit}
          disabled={loading || !input.trim()}
          style={{
            width: '100%',
            padding: '12px',
            fontSize: '16px',
            fontWeight: '600',
            color: 'white',
            backgroundColor: loading ? '#999' : '#0070f3',
            border: 'none',
            borderRadius: '8px',
            cursor: loading ? 'not-allowed' : 'pointer'
          }}
        >
          {loading ? 'Moderating...' : 'Submit Message'}
        </button>
      </div>

      {error && (
        <div style={{
          padding: '16px',
          marginBottom: '20px',
          backgroundColor: '#fee',
          border: '1px solid #fcc',
          borderRadius: '8px',
          color: '#c00'
        }}>
          {error}
        </div>
      )}

      {result && (
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: '1fr 1fr', 
          gap: '20px',
          marginTop: '20px'
        }}>
          <div>
            <h2 style={{ fontSize: '18px', marginBottom: '12px' }}>
              Sender View
            </h2>
            <div style={{
              padding: '20px',
              borderRadius: '8px',
              border: '2px solid',
              borderColor: result.isOffensive ? '#f00' : '#ddd',
              backgroundColor: result.isOffensive ? '#ffe6e6' : '#f9f9f9',
              minHeight: '100px'
            }}>
              <p style={{ 
                margin: 0,
                color: result.isOffensive ? '#c00' : '#333',
                fontWeight: result.isOffensive ? '600' : '400'
              }}>
                {result.senderView}
              </p>
              {result.isOffensive && (
                <p style={{
                  marginTop: '12px',
                  fontSize: '13px',
                  color: '#c00',
                  fontStyle: 'italic'
                }}>
                  ⚠️ This message contains offensive content
                </p>
              )}
            </div>
          </div>

          <div>
            <h2 style={{ fontSize: '18px', marginBottom: '12px' }}>
              Receiver View
            </h2>
            <div style={{
              padding: '20px',
              borderRadius: '8px',
              border: '2px solid #ddd',
              backgroundColor: '#f9f9f9',
              minHeight: '100px'
            }}>
              <p style={{ margin: 0, color: '#333' }}>
                {result.receiverView}
              </p>
              {result.isOffensive && (
                <p style={{
                  marginTop: '12px',
                  fontSize: '13px',
                  color: '#0a0',
                  fontStyle: 'italic'
                }}>
                  ✓ Cleaned by AI moderation
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}