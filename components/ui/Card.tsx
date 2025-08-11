// PRD.md Epic P0-1 | design.md Section 4 | architecture.md Section 3.1
'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: 'default' | 'elevated' | 'outline';
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

/**
 * Card component following design.md Section 4 specifications
 * - White background on card, rounded corners, subtle shadow
 * - Standard padding 16px, global margin 24px per design.md
 * - Used for survey summaries, recommendation modules, forum posts
 */
export function Card({ 
  children, 
  className, 
  variant = 'default',
  padding = 'md',
  ...props 
}: CardProps) {
  const baseStyles = 'bg-white rounded-xl border transition-shadow';
  
  const variants = {
    // design.md Section 4 - White background, rounded corners, subtle shadow
    default: 'border-greyscale-200 shadow-sm hover:shadow-md',
    elevated: 'border-greyscale-200 shadow-md hover:shadow-lg',
    outline: 'border-greyscale-300 shadow-none hover:shadow-sm'
  };
  
  const paddings = {
    // design.md Section 4 - Standard padding 16px
    none: 'p-0',
    sm: 'p-3',      // 12px
    md: 'p-6',      // 24px (1.5 * 16px for better visual balance)
    lg: 'p-8'       // 32px
  };
  
  return (
    <div
      className={cn(
        baseStyles,
        variants[variant],
        paddings[padding],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

interface CardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export function CardHeader({ children, className, ...props }: CardHeaderProps) {
  return (
    <div className={cn('mb-4', className)} {...props}>
      {children}
    </div>
  );
}

interface CardContentProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export function CardContent({ children, className, ...props }: CardContentProps) {
  return (
    <div className={cn('', className)} {...props}>
      {children}
    </div>
  );
}

interface CardFooterProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export function CardFooter({ children, className, ...props }: CardFooterProps) {
  return (
    <div className={cn('mt-4 pt-4', className)} {...props}>
      {children}
    </div>
  );
}

export { Card as default };