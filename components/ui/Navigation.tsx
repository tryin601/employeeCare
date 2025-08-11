// PRD.md Epic P0-1 | design.md Section 3.2 + 4 | architecture.md Section 3.1
'use client';

import React from 'react';
import Link from 'next/link';
import { useConsent } from '@/lib/contexts/ConsentContext';

interface NavigationProps {
  currentPage?: 'home' | 'privacy' | 'leadership' | 'transparency';
  showBreadcrumb?: boolean;
}

/**
 * Standardized Navigation component following design.md specifications
 * Ensures consistent header across all pages with proper typography and colors
 */
export function Navigation({ currentPage = 'home', showBreadcrumb = false }: NavigationProps) {
  const { hasRequiredConsent } = useConsent();

  const getBreadcrumbPath = () => {
    switch (currentPage) {
      case 'privacy':
        return (
          <div className="flex items-center space-x-2 text-sm">
            <Link href="/" className="hover:underline" style={{ color: 'white', opacity: 0.8 }}>Home</Link>
            <span style={{ color: 'white', opacity: 0.6 }}>|</span>
            <span style={{ color: 'white', fontWeight: 600 }}>Privacy Settings</span>
          </div>
        );
      case 'leadership':
        return (
          <div className="flex items-center space-x-2 text-sm">
            <Link href="/" className="hover:underline" style={{ color: 'white', opacity: 0.8 }}>Home</Link>
            <span style={{ color: 'white', opacity: 0.6 }}>|</span>
            <span style={{ color: 'white', fontWeight: 600 }}>Leadership Dashboard</span>
          </div>
        );
      case 'transparency':
        return (
          <div className="flex items-center space-x-2 text-sm">
            <Link href="/" className="hover:underline" style={{ color: 'white', opacity: 0.8 }}>Home</Link>
            <span style={{ color: 'white', opacity: 0.6 }}>|</span>
            <Link href="/privacy" className="hover:underline" style={{ color: 'white', opacity: 0.8 }}>Privacy Settings</Link>
            <span style={{ color: 'white', opacity: 0.6 }}>|</span>
            <span style={{ color: 'white', fontWeight: 600 }}>Data Transparency</span>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <nav className="backdrop-blur-sm border-b" style={{ backgroundColor: 'var(--primary-colour)', borderColor: 'var(--secondary-colour)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo Section */}
          <div className="flex items-center space-x-4">
            <Link href="/" className="flex items-center space-x-2">
              {/* Bayshore HealthCare Logo */}
              <div className="flex items-center space-x-2">
                {/* Bayshore logo - optimized for header */}
                <img 
                  src="/bayshore-logo.png" 
                  alt="Bayshore HealthCare" 
                  className="h-8 w-auto"
                />
                <div className="flex flex-col justify-center">
                  <span style={{ fontSize: '14px', lineHeight: '18px', color: 'white', fontWeight: 600, fontFamily: 'var(--font-open-sans)' }}>
                    EmployeeCare Platform
                  </span>
                </div>
              </div>
            </Link>
            {showBreadcrumb && (
              <div className="hidden sm:block">
                {getBreadcrumbPath()}
              </div>
            )}
          </div>
          
          {/* Navigation Links */}
          <div className="flex items-center space-x-4">
            {currentPage !== 'privacy' && (
              <Link 
                href="/privacy" 
                className="text-sm font-medium transition-colors"
                style={{ color: 'white' }}
                onMouseEnter={(e) => e.currentTarget.style.color = 'var(--accent-colour)'}
                onMouseLeave={(e) => e.currentTarget.style.color = 'white'}
              >
                Privacy Settings
              </Link>
            )}
            {currentPage !== 'leadership' && (
              <Link 
                href="/leadership" 
                className="text-sm font-medium transition-colors"
                style={{ color: 'white' }}
                onMouseEnter={(e) => e.currentTarget.style.color = 'var(--accent-colour)'}
                onMouseLeave={(e) => e.currentTarget.style.color = 'white'}
              >
                Leadership Dashboard
              </Link>
            )}
            
            {/* Privacy Status Indicator */}
            <div className="px-3 py-1 rounded-full text-xs font-medium"
              style={{ 
                backgroundColor: hasRequiredConsent() ? 'white' : 'var(--secondary-colour)',
                color: hasRequiredConsent() ? 'var(--primary-colour)' : 'white'
              }}>
              {hasRequiredConsent() ? '🛡️ Privacy Active' : '🚨 Consent Required'}
            </div>
          </div>
        </div>
        
        {/* Mobile Breadcrumb */}
        {showBreadcrumb && (
          <div className="sm:hidden pb-3">
            {getBreadcrumbPath()}
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navigation;