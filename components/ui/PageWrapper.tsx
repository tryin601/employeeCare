// PRD.md Epic P0-1 | design.md Section 3.1 + 3.3 | architecture.md Section 3.1
import React from 'react';
import { Navigation } from './Navigation';

interface PageWrapperProps {
  children: React.ReactNode;
  currentPage?: 'home' | 'privacy' | 'leadership' | 'transparency';
  showBreadcrumb?: boolean;
  background?: 'branded' | 'neutral';
  className?: string;
}

/**
 * Standardized page wrapper ensuring consistent layout across all pages
 * Implements design.md background and spacing specifications
 */
export function PageWrapper({ 
  children, 
  currentPage = 'home',
  showBreadcrumb = false,
  background = 'branded',
  className = ''
}: PageWrapperProps) {
  const getBackgroundClass = () => {
    switch (background) {
      case 'branded':
        return 'bg-accent'; // Updated to use new accent color
      case 'neutral':
        return 'bg-accent'; // Updated to use new accent color for consistency
      default:
        return 'bg-accent';
    }
  };

  return (
    <div className={`min-h-screen ${getBackgroundClass()} ${className}`}>
      <Navigation currentPage={currentPage} showBreadcrumb={showBreadcrumb} />
      <main>
        {children}
      </main>
    </div>
  );
}

export default PageWrapper;