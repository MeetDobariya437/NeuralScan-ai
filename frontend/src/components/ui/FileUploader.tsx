import React, { useState, useRef } from 'react';
import { Upload, FileText, X } from 'lucide-react';
import { GlassCard } from './GlassCard';

interface FileUploaderProps {
  onFileSelect: (file: File | null) => void;
}

export const FileUploader: React.FC<FileUploaderProps> = ({ onFileSelect }) => {
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile && droppedFile.type === 'application/pdf') {
      setFile(droppedFile);
      onFileSelect(droppedFile);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      onFileSelect(selectedFile);
    }
  };

  const clearFile = () => {
    setFile(null);
    onFileSelect(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <GlassCard 
      className={`relative border-dashed border-2 transition-all duration-300 min-h-[200px] flex flex-col items-center justify-center cursor-pointer ${
        isDragging ? 'border-primary bg-primary/10' : 'border-glass-stroke'
      }`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={() => fileInputRef.current?.click()}
    >
      <input 
        type="file" 
        className="hidden" 
        accept=".pdf" 
        ref={fileInputRef} 
        onChange={handleFileChange}
      />
      
      {!file ? (
        <>
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
            <Upload className="text-primary" size={24} />
          </div>
          <p className="text-lg font-medium">Drag & drop your resume</p>
          <p className="text-sm text-gray-400 mt-1">PDF format supported (Max 5MB)</p>
        </>
      ) : (
        <div className="flex items-center gap-4 w-full p-2">
          <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
            <FileText className="text-primary" size={24} />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-medium truncate">{file.name}</p>
            <p className="text-xs text-gray-400">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
          </div>
          <button 
            onClick={(e) => { e.stopPropagation(); clearFile(); }}
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <X size={18} />
          </button>
        </div>
      )}
    </GlassCard>
  );
};
