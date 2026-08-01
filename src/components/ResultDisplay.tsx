'use client';

import React, { useState } from 'react';

interface ResultDisplayProps {
  url: string;
  onReset: () => void;
}

export default function ResultDisplay({ url, onReset }: ResultDisplayProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  return (
    <div className="glass-panel result-container animate-fade-in">
      <div className="success-icon">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="48"
          height="48"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
          <polyline points="22 4 12 14.01 9 11.01"></polyline>
        </svg>
      </div>
      
      <h3 className="result-title text-gradient">업로드 성공!</h3>
      <p className="result-subtitle">이미지가 성공적으로 호스팅되었습니다.</p>

      <div className="url-box">
        <input type="text" readOnly value={url} className="url-input" />
        <button onClick={handleCopy} className={`copy-btn ${copied ? 'copied' : ''}`}>
          {copied ? '복사됨!' : '복사'}
        </button>
      </div>

      <div className="actions">
        <button onClick={onReset} className="btn-reset">
          다른 이미지 업로드
        </button>
      </div>

      <style jsx>{`
        .result-container {
          padding: 2rem;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
        }
        .success-icon {
          color: var(--success-color);
          margin-bottom: 0.5rem;
          animation: pulse-glow 2s infinite;
          border-radius: 50%;
        }
        .result-title {
          font-size: 1.5rem;
          font-weight: 700;
        }
        .result-subtitle {
          color: var(--text-secondary);
          margin-bottom: 1rem;
        }
        .url-box {
          display: flex;
          width: 100%;
          background: rgba(0, 0, 0, 0.3);
          border: 1px solid var(--glass-border);
          border-radius: 12px;
          overflow: hidden;
        }
        .url-input {
          flex: 1;
          background: transparent;
          border: none;
          color: var(--text-primary);
          padding: 1rem;
          font-family: monospace;
          font-size: 0.875rem;
          outline: none;
        }
        .copy-btn {
          background: rgba(255, 255, 255, 0.1);
          color: var(--text-primary);
          border: none;
          padding: 0 1.5rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .copy-btn:hover {
          background: rgba(255, 255, 255, 0.2);
        }
        .copy-btn.copied {
          background: var(--success-color);
          color: white;
        }
        .actions {
          margin-top: 1.5rem;
        }
        .btn-reset {
          background: transparent;
          color: var(--text-secondary);
          border: 1px solid var(--glass-border);
          padding: 0.75rem 1.5rem;
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.2s ease;
          font-family: inherit;
        }
        .btn-reset:hover {
          background: rgba(255, 255, 255, 0.1);
          color: var(--text-primary);
        }
      `}</style>
    </div>
  );
}
