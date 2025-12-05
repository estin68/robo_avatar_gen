import React, { useState } from 'react';
import { FileUpload } from './components/FileUpload';
import { Button } from './components/Button';
import { generateRoboAvatar } from './services/geminiService';
import { AppStatus } from './types';
import { Wand2, Download, RefreshCw, Cpu, Aperture, AlertCircle } from 'lucide-react';

const App: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [prompt, setPrompt] = useState<string>("sleek chrome finish, glowing neon blue eyes, cyberpunk aesthetics");
  const [status, setStatus] = useState<AppStatus>(AppStatus.IDLE);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!file) return;

    setStatus(AppStatus.GENERATING);
    setError(null);

    try {
      const resultUrl = await generateRoboAvatar(file, prompt);
      setGeneratedImage(resultUrl);
      setStatus(AppStatus.SUCCESS);
    } catch (err: any) {
      setError(err.message || "Something went wrong during transformation.");
      setStatus(AppStatus.ERROR);
    }
  };

  const handleDownload = () => {
    if (generatedImage) {
      const link = document.createElement('a');
      link.href = generatedImage;
      link.download = `robo-avatar-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const reset = () => {
    setFile(null);
    setGeneratedImage(null);
    setStatus(AppStatus.IDLE);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 relative overflow-x-hidden selection:bg-cyan-500/30">
      
      {/* Background Decor */}
      <div className="fixed inset-0 cyber-grid opacity-10 pointer-events-none z-0"></div>
      <div className="fixed top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 via-purple-500 to-cyan-500 shadow-[0_0_20px_rgba(6,182,212,0.5)] z-50"></div>

      <main className="relative z-10 max-w-6xl mx-auto px-4 py-8 md:py-12">
        
        {/* Header */}
        <header className="text-center mb-12 space-y-4">
          <div className="inline-flex items-center justify-center p-3 bg-slate-900/50 rounded-full border border-slate-800 shadow-xl backdrop-blur-md mb-4">
            <Cpu className="text-cyan-400 w-8 h-8 mr-3 animate-pulse" />
            <h1 className="text-3xl md:text-5xl font-display font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
              ROBO_AVATAR GEN
            </h1>
          </div>
          <p className="text-slate-400 max-w-lg mx-auto font-light text-sm md:text-base">
            Initialize transformation sequence. Upload biometric data (photo) to generate your futurist cybernetic counterpart.
          </p>
        </header>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          
          {/* LEFT COLUMN: Input & Controls */}
          <div className="space-y-6">
            
            {/* 1. Image Upload */}
            <div className="bg-slate-900/60 p-6 rounded-2xl border border-slate-800 shadow-2xl backdrop-blur-sm">
               <div className="flex items-center gap-2 mb-4 text-cyan-400 font-display text-sm tracking-widest">
                  <Aperture size={16} /> 01. SOURCE INPUT
               </div>
               <FileUpload 
                  selectedFile={file} 
                  onFileSelect={setFile} 
                  onClear={reset}
               />
            </div>

            {/* 2. Prompt Configuration */}
            <div className="bg-slate-900/60 p-6 rounded-2xl border border-slate-800 shadow-2xl backdrop-blur-sm">
               <div className="flex items-center gap-2 mb-4 text-purple-400 font-display text-sm tracking-widest">
                  <Wand2 size={16} /> 02. MODIFICATION PARAMETERS
               </div>
               
               <label className="block text-xs font-mono text-slate-500 mb-2 uppercase">Custom Style Instructions</label>
               <textarea
                 value={prompt}
                 onChange={(e) => setPrompt(e.target.value)}
                 className="w-full bg-slate-950 border border-slate-700 rounded-lg p-4 text-slate-300 focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none transition-all resize-none h-32 text-sm"
                 placeholder="Describe your robot style (e.g., rusty steampunk, sleek white plastic, terminator style...)"
               />
            </div>

            {/* Action Button */}
            <Button 
              onClick={handleGenerate} 
              disabled={!file || status === AppStatus.GENERATING}
              isLoading={status === AppStatus.GENERATING}
              className="w-full text-lg py-6 rounded-xl shadow-[0_0_30px_rgba(6,182,212,0.15)] hover:shadow-[0_0_40px_rgba(6,182,212,0.3)]"
            >
              {status === AppStatus.GENERATING ? 'PROCESSING NEURAL NET...' : 'INITIATE TRANSFORMATION'}
            </Button>
            
            {error && (
               <div className="flex items-start gap-3 p-4 bg-red-900/20 border border-red-500/50 rounded-lg text-red-200 text-sm">
                 <AlertCircle className="w-5 h-5 flex-shrink-0" />
                 <p>{error}</p>
               </div>
            )}
          </div>

          {/* RIGHT COLUMN: Output Preview */}
          <div className="relative">
             <div className="bg-slate-900/60 p-6 rounded-2xl border border-slate-800 shadow-2xl backdrop-blur-sm min-h-[500px] flex flex-col">
                <div className="flex items-center justify-between mb-4">
                   <div className="flex items-center gap-2 text-green-400 font-display text-sm tracking-widest">
                      <Cpu size={16} /> 03. OUTPUT RENDER
                   </div>
                   {status === AppStatus.SUCCESS && (
                     <div className="px-2 py-1 bg-green-900/30 border border-green-500/30 rounded text-xs text-green-400 font-mono">
                       RENDER_COMPLETE
                     </div>
                   )}
                </div>

                <div className="flex-1 flex items-center justify-center relative bg-slate-950/50 rounded-xl border border-slate-800 overflow-hidden">
                  
                  {/* Empty State */}
                  {status === AppStatus.IDLE && !generatedImage && (
                    <div className="text-center p-8 opacity-40">
                      <div className="w-24 h-24 mx-auto border-2 border-slate-700 rounded-full flex items-center justify-center mb-4">
                        <Cpu size={40} className="text-slate-600" />
                      </div>
                      <p className="font-mono text-sm">WAITING FOR INPUT DATA...</p>
                    </div>
                  )}

                  {/* Loading State */}
                  {status === AppStatus.GENERATING && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950 z-20">
                      <div className="relative w-32 h-32 mb-6">
                        <div className="absolute inset-0 border-4 border-slate-800 rounded-full"></div>
                        <div className="absolute inset-0 border-4 border-cyan-500 rounded-full border-t-transparent animate-spin"></div>
                        <div className="absolute inset-4 border-4 border-purple-500 rounded-full border-b-transparent animate-spin-reverse"></div>
                        <Cpu className="absolute inset-0 m-auto text-cyan-400 animate-pulse" size={32} />
                      </div>
                      <p className="text-cyan-400 font-display animate-pulse tracking-widest">GENERATING...</p>
                      <p className="text-slate-500 text-xs mt-2 font-mono">Applying cybernetic textures</p>
                    </div>
                  )}

                  {/* Success State */}
                  {generatedImage && (
                    <div className="relative w-full h-full group">
                      <img 
                        src={generatedImage} 
                        alt="Generated Avatar" 
                        className="w-full h-full object-contain max-h-[600px] animate-in fade-in zoom-in duration-700"
                      />
                      {/* Scanline effect overlay */}
                      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent opacity-30 pointer-events-none mix-blend-overlay"></div>
                    </div>
                  )}
                </div>

                {/* Actions Footer */}
                {status === AppStatus.SUCCESS && (
                  <div className="mt-6 flex flex-col sm:flex-row gap-4">
                    <Button variant="primary" onClick={handleDownload} className="flex-1">
                      <Download size={18} className="mr-2" /> SAVE TO DISK
                    </Button>
                    <Button variant="secondary" onClick={() => setGeneratedImage(null)} className="flex-1">
                      <RefreshCw size={18} className="mr-2" /> DISCARD
                    </Button>
                  </div>
                )}
             </div>
          </div>

        </div>
      </main>
      
      {/* Footer decorative */}
      <footer className="relative z-10 py-6 text-center text-slate-600 text-xs font-mono border-t border-slate-900 mt-12 bg-slate-950">
        <p>SYSTEM_VERSION_2.5 // POWERED BY GEMINI_API // SECURE_CONNECTION</p>
      </footer>
    </div>
  );
};

export default App;
