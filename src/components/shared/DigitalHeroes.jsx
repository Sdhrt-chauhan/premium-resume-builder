import React from 'react';
import { Rocket } from 'lucide-react';

export default function DigitalHeroes() {
  return (
    <div style={{
      padding: '24px',
      background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
      borderRadius: '12px',
      color: 'white',
      marginTop: '2rem',
      display: 'flex',
      flexDirection: 'column',
      gap: '16px',
      alignItems: 'center',
      textAlign: 'center',
      border: '1px solid #374151'
    }}>
      <div>
        <h3 style={{ fontSize: '1.2rem', fontWeight: '600', marginBottom: '8px' }}>Crafted with Excellence</h3>
        <p style={{ color: '#e2e8f0', fontSize: '1rem', fontWeight: '500' }}>
          Siddharth Chauhan
        </p>
        <p style={{ color: '#94a3b8', fontSize: '0.9rem', marginTop: '4px' }}>
          <a href="mailto:Sid.chauhan992@gmail.com" style={{ color: '#60a5fa', textDecoration: 'none' }}>Sid.chauhan992@gmail.com</a>
        </p>
      </div>
      
      <a 
        href="https://digitalheroesco.com" 
        target="_blank" 
        rel="noopener noreferrer"
        style={{
          background: '#3b82f6',
          color: 'white',
          padding: '12px 24px',
          borderRadius: '8px',
          textDecoration: 'none',
          fontWeight: '600',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          transition: 'background 0.2s ease',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
        }}
        onMouseOver={(e) => e.currentTarget.style.background = '#2563eb'}
        onMouseOut={(e) => e.currentTarget.style.background = '#3b82f6'}
      >
        <Rocket size={18} />
        Built for Digital Heroes
      </a>
    </div>
  );
}