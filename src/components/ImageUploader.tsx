'use client';

import React, { useCallback, useState } from 'react';

interface ImageUploaderProps {
  onFileSelect: (file: File) => void;
}

export default function ImageUploader({ onFileSelect }: ImageUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
        const file = e.dataTransfer.files[0];
        if (file.type.startsWith('image/')) {
          onFileSelect(file);
        } else {
          alert('이미지 파일만 업로드 가능합니다.');
        }
      }
    },
    [onFileSelect]
  );

  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files && e.target.files.length > 0) {
        const file = e.target.files[0];
        if (file.type.startsWith('image/')) {
          onFileSelect(file);
        } else {
          alert('이미지 파일만 업로드 가능합니다.');
        }
      }
    },
    [onFileSelect]
  );

  return (
    <div
      className={`glass-panel uploader-container ${isDragging ? 'dragging' : ''}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <input
        type="file"
        id="fileInput"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden-input"
      />
      <label htmlFor="fileInput" className="uploader-label">
        <div className="uploader-content">
          <div className="upload-icon">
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
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
              <polyline points="17 8 12 3 7 8"></polyline>
              <line x1="12" y1="3" x2="12" y2="15"></line>
            </svg>
          </div>
          <h3 className="upload-title">이미지를 이곳에 드래그하거나 클릭하여 업로드</h3>
          <p className="upload-subtitle">PNG, JPG, GIF 지원</p>
        </div>
      </label>
      
      <style jsx>{`
        .uploader-container {
          padding: 2rem;
          text-align: center;
          transition: all 0.3s ease;
          border: 2px dashed rgba(255, 255, 255, 0.2);
          cursor: pointer;
        }
        .uploader-container.dragging {
          border-color: var(--accent-color);
          background: rgba(139, 92, 246, 0.1);
          transform: scale(1.02);
        }
        .uploader-container:hover {
          border-color: rgba(255, 255, 255, 0.5);
          box-shadow: 0 0 20px rgba(139, 92, 246, 0.2);
        }
        .hidden-input {
          display: none;
        }
        .uploader-label {
          cursor: pointer;
          display: block;
          width: 100%;
          height: 100%;
        }
        .uploader-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
        }
        .upload-icon {
          color: var(--accent-color);
          margin-bottom: 0.5rem;
          animation: bounce 2s infinite;
        }
        .upload-title {
          font-size: 1.25rem;
          font-weight: 600;
        }
        .upload-subtitle {
          font-size: 0.875rem;
          color: var(--text-secondary);
        }
        
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
      `}</style>
    </div>
  );
}
