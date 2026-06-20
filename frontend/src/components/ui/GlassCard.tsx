import React from 'react';
import { cn } from '../../lib/utils';

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  glow?: 'cyan' | 'violet' | 'none';
}

export const GlassCard: React.FC<GlassCardProps> = ({ children, className, glow = 'none', ...props }) => {
  return (
    <div 
      className={cn(
        "glass-card p-6",
        glow === 'cyan' && "neon-glow-cyan",
        glow === 'violet' && "neon-glow-violet",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
