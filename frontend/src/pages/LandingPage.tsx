import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Brain, Sparkles, Target, Zap, RefreshCcw } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api/client';
import { FileUploader } from '../components/ui/FileUploader';
import { NeonButton } from '../components/ui/NeonButton';
import { GlassCard } from '../components/ui/GlassCard';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const [resume, setResume] = useState<File | null>(null);
  const [jobName, setJobName] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleFileSelect = async (file: File | null) => {
    setResume(file);
    if (file) {
      setIsUploading(true);
      try {
        const formData = new FormData();
        formData.append('resume', file);
        await api.post('/upload', formData);
        console.log('Upload successful');
      } catch (error) {
        console.error('Upload failed:', error);
      } finally {
        setIsUploading(false);
      }
    }
  };

  const handleStartAnalysis = async () => {
    if (!resume || !jobName) {
      return;
    }

    setIsAnalyzing(true);
    try {
      // Analyze with formatted prompt
      const prompt = `Evaluate for ${jobName} Engineer role`;
      const response = await api.post('/analyze', { input: prompt });

      console.log('Analysis complete:', response.data);
      navigate('/dashboard', { state: { results: response.data } });
    } catch (error) {
      console.error('Analysis failed:', error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen grid-bg">
      {/* Background Glows */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Navigation / Header */}
      <div className="container mx-auto px-6 py-8 relative z-20">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <NeonButton variant="secondary" className="px-5 py-2 text-xs uppercase tracking-widest font-bold opacity-50 cursor-not-allowed">Enterprise</NeonButton>
          </div>
        </div>
      </div>

      <main className="max-w-6xl mx-auto px-6 pt-4 pb-20 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex flex-col items-center gap-4 mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10">
              <Sparkles size={16} className="text-primary" />
              <span className="text-sm font-medium tracking-wider uppercase">AI-Powered Recruitment Intelligence</span>
            </div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="inline-flex items-center gap-3 px-3 py-1.5 rounded-xl bg-slate-900/50 border border-primary/20 backdrop-blur-sm"
            >
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-[10px] font-black tracking-[0.2em] uppercase text-gray-400">Architected by</span>
              <span className="text-[11px] font-black tracking-[0.1em] uppercase bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Meet Dobariya</span>
            </motion.div>
          </div>
          <h1 className="text-6xl md:text-7xl font-bold mb-6 tracking-tight">
            Optimize Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Career Path</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Harness the power of NeuralScan AI to align your professional profile with your dream roles through advanced semantic analysis.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Zap size={20} className="text-primary" />
              1. Upload Resume
            </h3>
            <div className="relative">
              <FileUploader onFileSelect={handleFileSelect} />
              {isUploading && (
                <div className="absolute inset-0 bg-background/60 backdrop-blur-sm flex items-center justify-center rounded-2xl z-20">
                  <div className="flex flex-col items-center gap-3">
                    <RefreshCcw className="animate-spin text-primary" size={32} />
                    <span className="text-sm font-bold tracking-widest uppercase">Processing Resume...</span>
                  </div>
                </div>
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Target size={20} className="text-secondary" />
              2. Job Name
            </h3>
            <GlassCard className="p-0 overflow-hidden min-h-[200px] flex flex-col items-center justify-center relative">
              <input 
                className="w-full bg-transparent px-8 py-4 outline-none text-2xl font-bold text-center placeholder:text-gray-700"
                placeholder="e.g. Frontend, DevOps, AI"
                value={jobName}
                onChange={(e) => setJobName(e.target.value)}
              />
              <div className="absolute bottom-4 text-xs text-gray-500 uppercase tracking-widest font-mono">
                System will evaluate for: {jobName || "..."} Engineer role
              </div>
            </GlassCard>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex justify-center mb-32"
        >
          <NeonButton 
            className="text-xl px-12 py-4 min-w-[280px]"
            onClick={handleStartAnalysis}
            disabled={isAnalyzing}
          >
            {isAnalyzing ? (
              <div className="flex items-center gap-3">
                <RefreshCcw className="animate-spin" size={20} />
                ANALYZING...
              </div>
            ) : "START ANALYSIS"}
          </NeonButton>
        </motion.div>

        {/* How it Works Section */}
        <section>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">The Neural Process</h2>
            <div className="h-1 w-20 bg-primary mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Brain, title: "Semantic Parsing", desc: "Our engine deconstructs your resume into multi-dimensional skill vectors." },
              { icon: Target, title: "Alignment Mapping", desc: "We measure the cognitive distance between your experience and role requirements." },
              { icon: Zap, title: "Actionable Insights", desc: "Receive strategic recommendations to bridge critical keyword gaps." }
            ].map((item, idx) => (
              <GlassCard key={idx} className="text-center group hover:border-primary/50 transition-colors">
                <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/10 transition-colors">
                  <item.icon size={32} className="text-primary" />
                </div>
                <h4 className="text-xl font-bold mb-3">{item.title}</h4>
                <p className="text-gray-400">{item.desc}</p>
              </GlassCard>
            ))}
          </div>
        </section>
      </main>
      <footer className="max-w-6xl mx-auto px-6 py-12 border-t border-white/5 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 opacity-60 hover:opacity-100 transition-opacity duration-500">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="NeuralScan Logo" className="w-5 h-5 object-contain grayscale" />
            <span className="text-sm font-bold tracking-widest uppercase">NeuralScan &copy; 2026</span>
          </div>
          
          <div className="flex items-center gap-2 text-sm font-medium">
            <span className="text-gray-500 uppercase tracking-tighter">Architected by</span>
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent font-black tracking-widest uppercase">Meet Dobariya</span>
          </div>

          <div className="flex gap-8 text-xs font-bold uppercase tracking-widest text-gray-500">
            <a href="#" className="hover:text-primary transition-colors">Privacy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms</a>
            <a href="#" className="hover:text-primary transition-colors">API</a>
          </div>
        </div>
      </footer>
    </div>
  );
};
