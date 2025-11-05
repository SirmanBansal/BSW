// src/components/CustomField.tsx

import { useState, useEffect } from 'react';
import { ClientSDK } from '@sitecore-marketplace-sdk/client';

export default function CustomField({ client }: { client: ClientSDK | null }) {
  // Disable Next.js font loading indicator
  useEffect(() => {
    document.body.style.fontFamily = 'system-ui, -apple-system, sans-serif';
  }, []);
  const [input, setInput] = useState<string>('');

  // Get the latest value on mount and whenever the client changes
  useEffect(() => {
    if (!client) return;
    const fetchValue = async () => {
      const latest = await client.getValue();

      // If latest is a JSON string, pretty print it
      if (typeof latest === 'string') {
        try {
          const parsed = JSON.parse(latest);
          if (typeof parsed === 'object' && parsed !== null) {
            setInput(JSON.stringify(parsed, null, 2));
            return;
          }
        } catch {
          // Not a JSON string, continue with the original string
        }
        setInput(latest);
      } else if (typeof latest === 'object' && latest !== null) {
        setInput(JSON.stringify(latest, null, 2));
      } else {
        setInput(latest ? String(latest) : '');
      }
    };
    fetchValue();
  }, [client]);

  // Set the input value when the client changes
  const handleSave = async () => {
    try {
      await client?.setValue(input, true);
      client?.closeApp();
    } catch {
      // Optionally handle error
    }
  };

  return (
    <div
      style={{
        padding: '20px',
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        fontFamily: 'system-ui, -apple-system, sans-serif',
      }}
    >
      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter HTML here..."
        rows={20}
        style={{
          width: '100%',
          minHeight: '400px',
          flex: 1,
          fontFamily: 'Consolas, Monaco, "Courier New", monospace',
          fontSize: '14px',
          padding: '12px',
          border: '1px solid #ccc',
          borderRadius: '4px',
          resize: 'vertical',
          marginBottom: '16px',
        }}
      />
      <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
        <button
          onClick={handleSave}
          style={{
            padding: '10px 20px',
            backgroundColor: '#0078d4',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '14px',
            fontFamily: 'system-ui, -apple-system, sans-serif',
          }}
        >
          Save
        </button>
        <button
          onClick={() => client?.closeApp()}
          style={{
            padding: '10px 20px',
            backgroundColor: '#6c757d',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '14px',
            fontFamily: 'system-ui, -apple-system, sans-serif',
          }}
        >
          Close
        </button>
      </div>
    </div>
  );
}
