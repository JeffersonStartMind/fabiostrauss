import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false,
  className = '',
  ...props 
}) => {
  const baseStyles = "py-4 px-8 font-sans uppercase tracking-widest text-sm font-semibold transition-all duration-500 ease-out flex items-center justify-center gap-2 relative overflow-hidden group";
  
  const variants = {
    primary: "bg-gold-gradient text-obsidian hover:shadow-[0_0_40px_rgba(197,160,89,0.6)] hover:brightness-110",
    outline: "border border-champagne-500 text-champagne-500 hover:bg-champagne-500 hover:text-obsidian backdrop-blur-sm"
  };

  return (
    <button 
      className={`
        ${baseStyles} 
        ${variants[variant]} 
        ${fullWidth ? 'w-full' : ''} 
        ${className}
      `}
      {...props}
    >
      <span className="relative z-10">{children}</span>
      {/* Shine effect overlay */}
      <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent z-0" />
    </button>
  );
};