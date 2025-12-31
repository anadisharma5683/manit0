'use client';

import { useState } from 'react';

type ModerationResult = {
  isOffensive: boolean;
  senderView: string;
  receiverView: string;
  timestamp: number;
};

export default function Home() {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<ModerationResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    if (!input.trim()) return;

    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/moderate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: input }),
      });

      if (!res.ok) throw new Error('Moderation failed');

      const data = await res.json();
      setHistory(prev => [...prev, { ...data, timestamp: Date.now() }]);
      setInput('');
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

  const clearHistory = () => {
    setHistory([]);
    setError('');
  };

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#1a1f2e',
      color: '#e1e4e8',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      fontSize: '14px'
    }}>
      <div style={{
        maxWidth: '1400px',
        margin: '0 auto',
        padding: '20px',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '20px',
        minHeight: '100vh'
      }}>
        
        {/* Left Panel - Sender Interface */}
        <div style={{
          backgroundColor: '#242b3d',
          border: '1px solid #2d3548',
          borderRadius: '8px',
          padding: '20px',
          display: 'flex',
          flexDirection: 'column'
        }}>
          <div style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#10b981' }} />
            <h2 style={{ margin: 0, fontSize: '13px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px', color: '#8b92a8' }}>
              Sender Interface
            </h2>
          </div>

          <div style={{ flex: 1, overflowY: 'auto', marginBottom: '20px' }}>
            {history.length === 0 ? (
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100%',
                color: '#6b7280',
                fontSize: '13px'
              }}>
                No messages sent yet
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {history.map((item) => (
                  <div
                    key={item.timestamp}
                    style={{
                      backgroundColor: item.isOffensive ? '#3d2429' : '#2d3548',
                      border: item.isOffensive ? '1px solid #dc2626' : '1px solid #3d4558',
                      borderRadius: '6px',
                      padding: '12px'
                    }}
                  >
                    <div style={{
                      fontSize: '15px',
                      color: item.isOffensive ? '#fca5a5' : '#e1e4e8',
                      marginBottom: '8px'
                    }}>
                      "{item.senderView}"
                    </div>
                    {item.isOffensive && (
                      <>
                        <div style={{ fontSize: '12px', color: '#9ca3af', marginBottom: '4px' }}>
                          Toxicity: 100.0%
                        </div>
                        <div style={{ fontSize: '12px', color: '#10b981' }}>
                          Rephrased as: "{item.receiverView}"
                        </div>
                      </>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type a message... (Try 'stupid', 'hate', 'ugly')"
              disabled={loading}
              style={{
                width: '100%',
                minHeight: '80px',
                padding: '12px',
                fontSize: '14px',
                backgroundColor: '#1a1f2e',
                border: '1px solid #3d4558',
                borderRadius: '6px',
                color: '#e1e4e8',
                resize: 'none',
                fontFamily: 'inherit',
                marginBottom: '10px',
                boxSizing: 'border-box'
              }}
            />
            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                onClick={handleSubmit}
                disabled={loading || !input.trim()}
                style={{
                  flex: 1,
                  padding: '10px',
                  fontSize: '14px',
                  fontWeight: '500',
                  color: '#fff',
                  backgroundColor: loading || !input.trim() ? '#4b5563' : '#3b82f6',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: loading || !input.trim() ? 'not-allowed' : 'pointer'
                }}
              >
                {loading ? 'Processing...' : 'Send'}
              </button>
              {history.length > 0 && (
                <button
                  onClick={clearHistory}
                  disabled={loading}
                  style={{
                    padding: '10px 16px',
                    fontSize: '14px',
                    fontWeight: '500',
                    color: '#9ca3af',
                    backgroundColor: '#1a1f2e',
                    border: '1px solid #3d4558',
                    borderRadius: '6px',
                    cursor: loading ? 'not-allowed' : 'pointer'
                  }}
                >
                  Clear
                </button>
              )}
            </div>
            {error && (
              <div style={{
                marginTop: '10px',
                padding: '10px',
                backgroundColor: '#3d2429',
                border: '1px solid #dc2626',
                borderRadius: '6px',
                fontSize: '13px',
                color: '#fca5a5'
              }}>
                {error}
              </div>
            )}
          </div>
        </div>

        {/* Right Panel - Receiver View */}
        <div style={{
          backgroundColor: '#242b3d',
          border: '1px solid #2d3548',
          borderRadius: '8px',
          padding: '20px',
          display: 'flex',
          flexDirection: 'column'
        }}>
          <div style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#10b981' }} />
            <h2 style={{ margin: 0, fontSize: '13px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px', color: '#8b92a8' }}>
              Receiver View
            </h2>
          </div>

          <div style={{ flex: 1, overflowY: 'auto' }}>
            {history.length === 0 ? (
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100%'
              }}>
                <div style={{
                  width: '120px',
                  height: '120px',
                  border: '2px solid #3d4558',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '16px',
                  fontSize: '24px',
                  color: '#4b5563'
                }}>
                  --
                </div>
                <div style={{ fontSize: '13px', color: '#6b7280', textTransform: 'uppercase', letterSpacing: '1px' }}>
                  Detector Idle
                </div>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {history.map((item) => (
                  <div
                    key={item.timestamp}
                    style={{
                      backgroundColor: '#2d3548',
                      border: '1px solid #3d4558',
                      borderRadius: '6px',
                      padding: '12px',
                      fontSize: '15px',
                      color: '#e1e4e8'
                    }}
                  >
                    {item.receiverView}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}