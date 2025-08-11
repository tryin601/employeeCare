// PRD.md Epic P0-1 | design.md Section 4 | architecture.md Section 3.1
'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

/**
 * Button component following design.md Section 4 specifications
 * - Primary: Solid teal (#0081A2) with white text, hover darker
 * - Secondary: Outline style in teal
 * - States: hover, active, focus outline, disabled
 * - Typography: Open Sans 16px/700 weight per design.md Section 3.2
 */
export function Button({ 
  variant = 'primary', 
  size = 'md', 
  className, 
  children, 
  disabled,
  ...props 
}: ButtonProps) {
  const baseStyles = 'inline-flex items-center justify-center rounded-lg font-bold transition-colors focus:outline-none focus:ring-2 focus:ring-interactive-focus focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variants = {
    // Updated with new brand colors - Primary button: Deep teal (#004e78)
    primary: 'bg-primary text-white hover:bg-secondary active:bg-secondary',
    // Updated with new brand colors - Secondary button: Outline style in teal
    secondary: 'border-2 border-primary text-primary hover:bg-primary hover:text-white active:bg-secondary active:border-secondary',
    outline: 'border border-greyscale-300 hover:bg-greyscale-50 active:bg-greyscale-100',
    ghost: 'text-primary hover:bg-accent hover:text-secondary'
  };
  
  const sizes = {
    // design.md Section 3.2 - Button typography specifications
    sm: 'px-3 py-1.5 text-sm btn-sm', // 14px/18px
    md: 'px-4 py-2 text-base btn-lg',  // 16px/20px  
    lg: 'px-6 py-3 text-lg btn-lg'     // 16px/20px
  };
  
  return (
    <button
      className={cn(
        baseStyles,
        variants[variant],
        sizes[size],
        className
      )}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;