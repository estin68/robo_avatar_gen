import React, { useRef } from 'react';
import { Upload, X } from 'lucide-react';

interface FileUploadProps {
  onFileSelect: (file: File) => void;
  selectedFile: File | null;
  onClear: () => void;
}

export const FileUpload: React.FC<FileUploadProps> = ({ onFileSelect, selectedFile, onClear }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [previewUrl, setPreviewUrl] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (selectedFile) {
      const url = URL.createObjectURL(selectedFile);
      setPreviewUrl(url);
      return () => URL.revokeObjectURL(url);
    } else {
      setPreviewUrl(null);
    }
  }, [selectedFile]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onFileSelect(e.target.files[0]);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onFileSelect(e.dataTransfer.files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  if (selectedFile && previewUrl) {
    return (
      <div className="relative w-full aspect-square md:aspect-[4/3] rounded-xl overflow-hidden border-2 border-cyan-500/50 shadow-lg group">
        <img 
          src={previewUrl} 
          alt="Original" 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
             <button 
                onClick={onClear}
                className="bg-red-500/80 p-3 rounded-full text-white hover:bg-red-600 transition-colors backdrop-blur-sm"
             >
                <X size={24} />
             </button>
        </div>
        <div className="absolute bottom-0 left-0 right-0 bg-black/60 backdrop-blur-sm p-2 text-center text-xs text-cyan-200 font-mono">
          ORIGINAL_INPUT_DETECTED
        </div>
      </div>
    );
  }

  return (
    <div 
      className="w-full aspect-square md:aspect-[4/3] border-2 border-dashed border-slate-600 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:border-cyan-400 hover:bg-cyan-950/20 transition-all group relative overflow-hidden"
      onClick={() => fileInputRef.current?.click()}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
    >
      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileChange} 
        accept="image/*" 
        className="hidden" 
      />
      
      <div className="z-10 flex flex-col items-center gap-4 text-slate-400 group-hover:text-cyan-300 transition-colors">
        <div className="p-4 rounded-full bg-slate-800 group-hover:bg-cyan-900/50 transition-colors ring-1 ring-slate-700 group-hover:ring-cyan-500/50">
           <Upload size={32} />
        </div>
        <div className="text-center">
          <p className="font-display font-bold text-lg">UPLOAD SOURCE</p>
          <p className="text-sm font-light opacity-70">Click or Drag Image</p>
        </div>
      </div>

      {/* Grid animation background */}
      <div className="absolute inset-0 cyber-grid opacity-20 pointer-events-none"></div>
    </div>
  );
};
