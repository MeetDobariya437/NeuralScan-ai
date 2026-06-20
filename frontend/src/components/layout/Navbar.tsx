import React from 'react';
import { Link } from 'react-router-dom';
import { Brain, ShieldCheck } from 'lucide-react';

export const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/50 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center group-hover:neon-glow-cyan transition-all duration-300">
            <Brain className="text-primary" size={24} />
          </div>
          <span className="text-xl font-bold tracking-tight">NEURAL<span className="text-primary">SCAN</span></span>
        </Link>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
          <Link to="/" className="hover:text-primary transition-colors">Analyzer</Link>
          <Link to="/" className="hover:text-primary transition-colors">Features</Link>
          <Link to="/" className="hover:text-primary transition-colors">Pricing</Link>
          <div className="h-4 w-px bg-white/10" />
          <div className="flex items-center gap-2 text-primary">
            <ShieldCheck size={18} />
            Enterprise Ready
          </div>
        </div>
      </div>
    </nav>
  );
};
