import React, { useState } from 'react';
import { UploadCloud, File, CheckCircle2, X } from 'lucide-react';
import { Button } from './Button';

export const FileUpload = ({
  label = "Upload Flight Log or Document",
  allowedTypes = ".pdf, .png, .jpg, .docx",
  onFileSelect
}) => {
  const [file, setFile] = useState(null);
  const [progress, setProgress] = useState(0);

  const handleDrop = (e) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      uploadFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      uploadFile(e.target.files[0]);
    }
  };

  const uploadFile = (selectedFile) => {
    setFile(selectedFile);
    setProgress(0);
    // Simulate upload progress
    let p = 0;
    const interval = setInterval(() => {
      p += 25;
      if (p >= 100) {
        setProgress(100);
        clearInterval(interval);
        if (onFileSelect) onFileSelect(selectedFile);
      } else {
        setProgress(p);
      }
    }, 150);
  };

  const removeFile = () => {
    setFile(null);
    setProgress(0);
  };

  return (
    <div className="w-full flex flex-col gap-2">
      <span className="text-xs font-semibold text-ink-700 uppercase tracking-wider">{label}</span>

      {!file ? (
        <label
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
          className="w-full border-2 border-dashed border-ink-900/15 hover:border-teal-500 rounded-2xl p-6 flex flex-col items-center justify-center gap-2 cursor-pointer bg-paper-tint/50 hover:bg-teal-500/5 transition-all duration-150 group"
        >
          <div className="w-12 h-12 rounded-full bg-teal-500/10 text-teal-700 flex items-center justify-center group-hover:scale-110 transition-transform">
            <UploadCloud className="w-6 h-6 stroke-[2]" />
          </div>
          <div className="text-center">
            <span className="text-sm font-semibold text-ink-900 block">Click to upload or drag & drop</span>
            <span className="text-xs text-ink-500 font-mono mt-0.5 block">{allowedTypes} up to 25MB</span>
          </div>
          <input type="file" onChange={handleChange} className="hidden" accept={allowedTypes} />
        </label>
      ) : (
        <div className="w-full flat-card p-4 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-teal-500/10 text-teal-700 flex items-center justify-center">
                <File className="w-5 h-5" />
              </div>
              <div>
                <span className="text-sm font-semibold text-ink-900 block truncate max-w-xs">{file.name}</span>
                <span className="text-xs text-ink-500 font-mono">{(file.size / 1024).toFixed(1)} KB</span>
              </div>
            </div>
            <button onClick={removeFile} className="p-1 rounded-lg text-ink-500 hover:text-module-alert">
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Progress bar */}
          <div className="w-full bg-ink-900/5 h-2 rounded-full overflow-hidden">
            <div
              className="bg-teal-500 h-full transition-all duration-200"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="flex justify-between items-center text-xs font-mono">
            <span className="text-ink-500">
              {progress < 100 ? `Uploading... ${progress}%` : 'Upload Complete'}
            </span>
            {progress === 100 && (
              <span className="text-teal-700 flex items-center gap-1 font-semibold">
                <CheckCircle2 className="w-3.5 h-3.5" /> Verified
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
