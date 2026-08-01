'use client';

import React, { useState, useEffect } from 'react';
import ImageUploader from '@/components/ImageUploader';
import ImagePreview from '@/components/ImagePreview';
import ResultDisplay from '@/components/ResultDisplay';

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [apiKey, setApiKey] = useState<string>('');
  const [showSettings, setShowSettings] = useState(false);

  useEffect(() => {
    const savedKey = localStorage.getItem('imgbb_api_key');
    if (savedKey) {
      setApiKey(savedKey);
    } else {
      setShowSettings(true); // Show settings on first load if no key
    }
  }, []);

  const saveApiKey = (key: string) => {
    setApiKey(key);
    localStorage.setItem('imgbb_api_key', key);
    setShowSettings(false);
  };

  const handleUpload = async () => {
    if (!file) return;
    if (!apiKey) {
      alert('ImgBB API Key가 필요합니다. 설정에서 키를 입력해주세요.');
      setShowSettings(true);
      return;
    }

    setIsUploading(true);

    try {
      const formData = new FormData();
      formData.append('image', file);

      // ImgBB API call
      const res = await fetch(`https://api.imgbb.com/1/upload?key=${apiKey}`, {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();

      if (data.success) {
        setResultUrl(data.data.url);
      } else {
        alert('업로드 실패: ' + (data.error?.message || '알 수 없는 오류'));
      }
    } catch (err) {
      console.error(err);
      alert('업로드 중 오류가 발생했습니다.');
    } finally {
      setIsUploading(false);
    }
  };

  const resetState = () => {
    setFile(null);
    setResultUrl(null);
  };

  return (
    <main className="main-container">
      {/* Settings Button */}
      <button className="settings-btn" onClick={() => setShowSettings(!showSettings)}>
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="3"></circle>
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
        </svg>
      </button>

      <div className="content-wrapper">
        <header className="header animate-fade-in">
          <h1 className="title text-gradient">Image to Public URL</h1>
          <p className="subtitle">내 컴퓨터의 이미지를 인터넷에 무료로 호스팅하고 공개 URL을 얻으세요.</p>
        </header>

        {showSettings && (
          <div className="glass-panel settings-panel animate-fade-in">
            <h3>API 설정</h3>
            <p className="settings-desc">
              이미지 업로드를 위해 <a href="https://api.imgbb.com/" target="_blank" rel="noreferrer" className="link">ImgBB API Key</a>가 필요합니다. 
              가입 후 무료로 발급받을 수 있습니다.
            </p>
            <div className="input-group">
              <input 
                type="password" 
                placeholder="ImgBB API Key 입력..." 
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                className="api-input"
              />
              <button onClick={() => saveApiKey(apiKey)} className="btn-save">저장</button>
            </div>
          </div>
        )}

        <div className="upload-section animate-fade-in" style={{ animationDelay: '0.1s' }}>
          {!file && !resultUrl && (
            <ImageUploader onFileSelect={(selectedFile) => setFile(selectedFile)} />
          )}

          {file && !resultUrl && (
            <ImagePreview 
              file={file} 
              onClear={() => setFile(null)} 
              onUpload={handleUpload} 
              isUploading={isUploading} 
            />
          )}

          {resultUrl && (
            <ResultDisplay url={resultUrl} onReset={resetState} />
          )}
        </div>
      </div>

      <style jsx>{`
        .main-container {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
          position: relative;
        }
        .settings-btn {
          position: absolute;
          top: 2rem;
          right: 2rem;
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid var(--glass-border);
          color: var(--text-primary);
          width: 48px;
          height: 48px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
          z-index: 10;
        }
        .settings-btn:hover {
          background: rgba(255, 255, 255, 0.2);
          transform: rotate(45deg);
        }
        .content-wrapper {
          width: 100%;
          max-width: 600px;
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }
        .header {
          text-align: center;
        }
        .title {
          font-size: 3rem;
          font-weight: 800;
          margin-bottom: 0.5rem;
          letter-spacing: -0.05em;
        }
        .subtitle {
          color: var(--text-secondary);
          font-size: 1.125rem;
        }
        .settings-panel {
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        .settings-desc {
          font-size: 0.875rem;
          color: var(--text-secondary);
          line-height: 1.5;
        }
        .link {
          color: var(--accent-color);
          text-decoration: underline;
        }
        .input-group {
          display: flex;
          gap: 0.5rem;
        }
        .api-input {
          flex: 1;
          background: rgba(0, 0, 0, 0.2);
          border: 1px solid var(--glass-border);
          border-radius: 8px;
          padding: 0.75rem 1rem;
          color: var(--text-primary);
          outline: none;
          transition: border-color 0.2s;
        }
        .api-input:focus {
          border-color: var(--accent-color);
        }
        .btn-save {
          background: var(--accent-gradient);
          color: white;
          border: none;
          padding: 0 1.5rem;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          transition: opacity 0.2s;
        }
        .btn-save:hover {
          opacity: 0.9;
        }
        .upload-section {
          min-height: 300px;
        }
      `}</style>
    </main>
  );
}
