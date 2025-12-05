import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger';
  isLoading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  isLoading = false, 
  className = '', 
  disabled,
  ...props 
}) => {
  const baseStyles = "relative inline-flex items-center justify-center px-6 py-3 overflow-hidden font-display font-bold tracking-wider text-white transition-all duration-300 rounded-lg group focus:outline-none focus:ring";
  
  const variants = {
    primary: "bg-cyan-600 hover:bg-cyan-500 focus:ring-cyan-400 border border-cyan-500 shadow-[0_0_15px_rgba(8,145,178,0.5)]",
    secondary: "bg-slate-700 hover:bg-slate-600 focus:ring-slate-500 border border-slate-600",
    danger: "bg-red-600 hover:bg-red-500 focus:ring-red-400 border border-red-500"
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${disabled || isLoading ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      <span className="relative flex items-center gap-2">
        {isLoading && (
          <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
        )}
        {children}
      </span>
      
      {/* Glitch effect overlay on hover for primary */}
      {variant === 'primary' && !disabled && !isLoading && (
         <span className="absolute inset-0 w-full h-full -mt-1 rounded-lg opacity-0 hover:opacity-100 bg-gradient-to-b from-transparent via-transparent to-cyan-400/20"></span>
      )}
    </button>
  );
};
