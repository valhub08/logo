'use client';

import React, { useEffect, useState } from 'react';

interface ImagePreviewProps {
  file: File;
  onClear: () => void;
  onUpload: () => void;
  isUploading: boolean;
}

export default function ImagePreview({ file, onClear, onUpload, isUploading }: ImagePreviewProps) {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    const objectUrl = URL.createObjectURL(file);
    setPreviewUrl(objectUrl);
    
    return () => {
      URL.revokeObjectURL(objectUrl);
    };
  }, [file]);

  if (!previewUrl) return null;

  return (
    <div className="glass-panel preview-container animate-fade-in">
      <div className="preview-image-wrapper">
        <img src={previewUrl} alt="Preview" className="preview-image" />
      </div>
      
      <div className="file-info">
        <p className="file-name">{file.name}</p>
        <p className="file-size">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
      </div>

      <div className="actions">
        <button 
          onClick={onClear} 
          disabled={isUploading}
          className="btn btn-secondary"
        >
          취소
        </button>
        <button 
          onClick={onUpload} 
          disabled={isUploading}
          className="btn btn-primary"
        >
          {isUploading ? '업로드 중...' : 'URL 생성하기'}
        </button>
      </div>

      <style jsx>{`
        .preview-container {
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        .preview-image-wrapper {
          width: 100%;
          max-height: 300px;
          border-radius: 12px;
          overflow: hidden;
          background: rgba(0,0,0,0.2);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .preview-image {
          max-width: 100%;
          max-height: 300px;
          object-fit: contain;
        }
        .file-info {
          text-align: center;
        }
        .file-name {
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: 0.25rem;
          word-break: break-all;
        }
        .file-size {
          font-size: 0.875rem;
          color: var(--text-secondary);
        }
        .actions {
          display: flex;
          gap: 1rem;
          justify-content: center;
        }
        .btn {
          padding: 0.75rem 1.5rem;
          border-radius: 12px;
          font-weight: 600;
          font-size: 1rem;
          cursor: pointer;
          transition: all 0.2s ease;
          border: none;
          outline: none;
          font-family: inherit;
        }
        .btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
        .btn-secondary {
          background: rgba(255, 255, 255, 0.1);
          color: var(--text-primary);
        }
        .btn-secondary:hover:not(:disabled) {
          background: rgba(255, 255, 255, 0.2);
        }
        .btn-primary {
          background: var(--accent-gradient);
          color: white;
          box-shadow: 0 4px 15px rgba(139, 92, 246, 0.4);
        }
        .btn-primary:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(139, 92, 246, 0.6);
        }
      `}</style>
    </div>
  );
}
