import React from 'react';
import { cn } from '../../lib/utils';

interface NeonButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
  glow?: boolean;
}

export const NeonButton: React.FC<NeonButtonProps> = ({ 
  children, 
  className, 
  variant = 'primary', 
  glow = true,
  ...props 
}) => {
  return (
    <button 
      className={cn(
        variant === 'primary' ? "btn-primary" : "btn-secondary",
        !glow && "shadow-none",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};
