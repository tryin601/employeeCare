'use client';

import React, { useState, useEffect } from 'react';
import { useConsent } from '@/lib/contexts/ConsentContext';

interface PrivacyBannerProps {
  variant?: 'info' | 'warning' | 'success';
  showOnConsentChange?: boolean;
  onGrantConsent?: () => void;
}

export default function PrivacyBanner({ 
  variant = 'info', 
  showOnConsentChange = false,
  onGrantConsent
}: PrivacyBannerProps) {
  const { hasRequiredConsent, consentState } = useConsent();
  const [isVisible, setIsVisible] = useState(false);
  const [lastConsentState, setLastConsentState] = useState(consentState);

  useEffect(() => {
    // Show banner if required consent is missing
    if (!hasRequiredConsent()) {
      setIsVisible(true);
      return;
    }

    // Show banner on consent changes if enabled
    if (showOnConsentChange && consentState.lastUpdated !== lastConsentState.lastUpdated) {
      setIsVisible(true);
      setLastConsentState(consentState);
      
      // Auto-hide after 5 seconds for consent change notifications
      const timer = setTimeout(() => {
        setIsVisible(false);
      }, 5000);
      
      return () => clearTimeout(timer);
    }
  }, [hasRequiredConsent, consentState, lastConsentState, showOnConsentChange]);

  if (!isVisible) return null;

  const getBannerStyles = () => {
    switch (variant) {
      case 'warning':
        return 'bg-warning-background border-warning-light text-warning-dark';
      case 'success':
        return 'bg-success-background border-success-light text-success-dark';
      default:
        return 'bg-info-background border-info-light text-info-dark';
    }
  };

  const getIcon = () => {
    switch (variant) {
      case 'warning':
        return '⚠️';
      case 'success':
        return '✅';
      default:
        return '🛡️';
    }
  };

  const getBannerContent = () => {
    if (!hasRequiredConsent()) {
      return {
        title: 'Privacy Consent Required',
        message: 'To ensure your safety and privacy in this wellness platform, we need your consent for basic data collection.',
        action: 'Review Privacy Settings'
      };
    }

    if (showOnConsentChange) {
      return {
        title: 'Privacy Settings Updated',
        message: 'Your consent preferences have been saved successfully.',
        action: null
      };
    }

    return {
      title: 'Privacy Protected',
      message: 'Your data is anonymized and encrypted. You control what information you share.',
      action: 'View Privacy Details'
    };
  };

  const content = getBannerContent();

  return (
    <div className={`border rounded-lg p-4 ${getBannerStyles()} transition-all duration-300`}>
      <div className="flex items-start space-x-3">
        <span className="text-xl flex-shrink-0 mt-0.5">{getIcon()}</span>
        
        <div className="flex-1 min-w-0">
          <h3 className="font-medium text-sm">
            {content.title}
          </h3>
          <p className="text-sm mt-1 opacity-90">
            {content.message}
          </p>
          
          {/* Privacy Highlights */}
          {variant === 'info' && hasRequiredConsent() && (
            <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
              <div className="flex items-center space-x-1">
                <span>🔒</span>
                <span>End-to-end encrypted</span>
              </div>
              <div className="flex items-center space-x-1">
                <span>👤</span>
                <span>Fully anonymized</span>
              </div>
              <div className="flex items-center space-x-1">
                <span>🇨🇦</span>
                <span>PIPEDA compliant</span>
              </div>
            </div>
          )}
        </div>
        
        <div className="flex-shrink-0">
          {content.action && (
            <button
              onClick={() => {
                // MOCK_ONLY - In real app, would navigate to privacy settings
                console.log('Navigate to privacy settings');
              }}
              className="text-sm font-medium underline hover:no-underline"
            >
              {content.action}
            </button>
          )}
          
          <button
            onClick={() => setIsVisible(false)}
            className="ml-3 text-lg hover:opacity-70"
            aria-label="Dismiss"
          >
            ×
          </button>
        </div>
      </div>
    </div>
  );
}

// Specific banner variants for common use cases
export function PrivacyWarningBanner() {
  return (
    <PrivacyBanner 
      variant="warning"
    />
  );
}

export function PrivacySuccessBanner() {
  return (
    <PrivacyBanner 
      variant="success" 
      showOnConsentChange={true}
    />
  );
}

// Sticky banner for critical privacy notices
export function StickyPrivacyBanner() {
  const { hasRequiredConsent } = useConsent();
  
  if (hasRequiredConsent()) return null;
  
  return (
    <div className="fixed top-0 left-0 right-0 z-40 shadow-lg">
      <div className="bg-red-600 text-white p-3">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <span className="text-xl">🚨</span>
            <div>
              <span className="font-medium">Action Required:</span>
              <span className="ml-2">Privacy consent needed to continue</span>
            </div>
          </div>
          
          <button
            onClick={() => {
              if (onGrantConsent) {
                onGrantConsent();
              } else {
                console.log('No onGrantConsent handler provided');
              }
            }}
            className="bg-white text-emergency px-4 py-1 rounded font-medium hover:bg-greyscale-50"
          >
            Grant Consent
          </button>
        </div>
      </div>
    </div>
  );
}