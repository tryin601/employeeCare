'use client';

import React, { useState, useEffect } from 'react';
import { useConsent } from '@/lib/contexts/ConsentContext';
import { ConsentType } from '@/lib/types/privacy';

interface ConsentModalProps {
  isOpen: boolean;
  onClose: () => void;
  requiredConsents?: ConsentType[];
}

const consentDescriptions = {
  [ConsentType.DATA_COLLECTION]: {
    title: 'Wellness Data Collection',
    description: 'Allow us to collect your anonymized wellness check-in responses to help identify burnout patterns and provide better support.',
    icon: '📊',
    required: true
  },
  [ConsentType.ANALYTICS]: {
    title: 'Usage Analytics',
    description: 'Help us improve the platform by sharing how you use different features (anonymously).',
    icon: '📈',
    required: false
  },
  [ConsentType.PEER_FORUM]: {
    title: 'Anonymous Peer Forum',
    description: 'Participate in anonymous peer support discussions with other caregivers.',
    icon: '💬',
    required: false
  },
  [ConsentType.THERAPIST_BOOKING]: {
    title: 'Anonymous Therapy Sessions',
    description: 'Book anonymous sessions with licensed therapists when your risk score indicates you might benefit.',
    icon: '🩺',
    required: false
  },
  [ConsentType.NOTIFICATIONS]: {
    title: 'Wellness Notifications',
    description: 'Receive gentle reminders for check-ins and notifications about available support resources.',
    icon: '🔔',
    required: false
  }
};

export default function ConsentModal({ isOpen, onClose, requiredConsents = [] }: ConsentModalProps) {
  const { consentState, updateConsent } = useConsent();
  const [tempConsent, setTempConsent] = useState<Record<ConsentType, boolean>>({
    [ConsentType.DATA_COLLECTION]: consentState.dataCollection,
    [ConsentType.ANALYTICS]: consentState.analytics,
    [ConsentType.PEER_FORUM]: consentState.peerForum,
    [ConsentType.THERAPIST_BOOKING]: consentState.therapistBooking,
    [ConsentType.NOTIFICATIONS]: consentState.notifications
  });

  const consentTypes = Object.values(ConsentType);

  // Update tempConsent when consentState changes
  useEffect(() => {
    setTempConsent({
      [ConsentType.DATA_COLLECTION]: consentState.dataCollection,
      [ConsentType.ANALYTICS]: consentState.analytics,
      [ConsentType.PEER_FORUM]: consentState.peerForum,
      [ConsentType.THERAPIST_BOOKING]: consentState.therapistBooking,
      [ConsentType.NOTIFICATIONS]: consentState.notifications
    });
  }, [consentState]);

  // Check if user has already completed initial consent flow
  useEffect(() => {
    const hasCompletedInitialConsent = localStorage.getItem('hasCompletedInitialConsent');
    if (hasCompletedInitialConsent === 'true' && consentState.dataCollection) {
      onClose();
    }
  }, [consentState.dataCollection, onClose]);

  if (!isOpen) return null;

  const handleConsentChange = (type: ConsentType, granted: boolean) => {
    setTempConsent(prev => ({ ...prev, [type]: granted }));
  };

  const handleSubmit = () => {
    // Apply all consent choices
    Object.entries(tempConsent).forEach(([type, granted]) => {
      updateConsent(type as ConsentType, granted);
    });
    
    // Mark that user has completed initial consent flow
    localStorage.setItem('hasCompletedInitialConsent', 'true');
    
    onClose();
  };

  const canSubmit = () => {
    // Required consent (DATA_COLLECTION) must be granted
    return tempConsent[ConsentType.DATA_COLLECTION];
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="p-6 border-b" style={{ borderColor: 'var(--secondary-colour)' }}>
          <h2 className="text-heading mb-2" style={{ fontSize: '24px', lineHeight: '32px', fontWeight: 600 }}>
            Privacy & Consent Settings
          </h2>
          <p style={{ fontSize: '16px', lineHeight: '24px', color: 'var(--text-colour)' }}>
            Your privacy and consent are our top priorities. Please review and set your preferences for all data permissions below.
          </p>
        </div>

        {/* FRIES Principles */}
        <div className="p-6 bg-accent">
          <h3 className="text-heading mb-3" style={{ fontSize: '18px', lineHeight: '26px', fontWeight: 600 }}>
            Your Rights (FRIES Model)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 text-sm" style={{ color: 'var(--text-colour)' }}>
            <div>
              <strong>Freely given:</strong> You can say no without consequences
            </div>
            <div>
              <strong>Reversible:</strong> Change your mind anytime in settings
            </div>
            <div>
              <strong>Informed:</strong> We explain exactly what data we collect
            </div>
            <div>
              <strong>Enthusiastic:</strong> Only say yes if you're comfortable
            </div>
            <div>
              <strong>Specific:</strong> Each permission is separate and clear
            </div>
          </div>
        </div>

        {/* All Consent Items */}
        <div className="p-6 space-y-4">
          {consentTypes.map((type) => {
            const desc = consentDescriptions[type];
            return (
              <div 
                key={type} 
                className="border rounded-lg p-4"
                style={{ 
                  borderColor: desc.required ? 'var(--secondary-colour)' : 'var(--accent-colour)',
                  backgroundColor: desc.required ? 'var(--accent-colour)' : 'white'
                }}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center mb-2">
                      <span className="text-2xl mr-3">{desc.icon}</span>
                      <h4 className="text-heading" style={{ fontSize: '18px', lineHeight: '26px', fontWeight: 600 }}>
                        {desc.title}
                        {desc.required && (
                          <span className="ml-2 px-2 py-1 bg-emergency-background text-emergency-dark rounded-full text-xs">
                            Required
                          </span>
                        )}
                      </h4>
                    </div>
                    <p className="mb-3" style={{ fontSize: '14px', lineHeight: '20px', color: 'var(--text-colour)' }}>
                      {desc.description}
                    </p>
                    {desc.required && (
                      <p className="text-xs text-emergency-dark">
                        ⚠️ Required for platform safety and functionality
                      </p>
                    )}
                  </div>
                  
                  <div className="flex flex-col space-y-2">
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="radio"
                        name={`consent-${type}`}
                        checked={tempConsent[type] === true}
                        onChange={() => handleConsentChange(type, true)}
                        className="w-4 h-4"
                        style={{ accentColor: 'var(--primary-colour)' }}
                      />
                      <span className="text-sm font-medium" style={{ color: 'var(--primary-colour)' }}>
                        Yes, I consent
                      </span>
                    </label>
                    
                    {!desc.required && (
                      <label className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="radio"
                          name={`consent-${type}`}
                          checked={tempConsent[type] === false}
                          onChange={() => handleConsentChange(type, false)}
                          className="w-4 h-4"
                          style={{ accentColor: 'var(--secondary-colour)' }}
                        />
                        <span className="text-sm" style={{ color: 'var(--text-colour)' }}>
                          No, I do not consent
                        </span>
                      </label>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t" style={{ borderColor: 'var(--secondary-colour)' }}>
          <div className="flex justify-between items-center">
            <p className="text-sm" style={{ color: 'var(--text-colour)' }}>
              You can change these settings anytime in your Privacy Settings.
            </p>
            
            <div className="flex space-x-3">
              <button
                onClick={onClose}
                className="px-4 py-2 border rounded-lg hover:bg-greyscale-50"
                style={{ 
                  borderColor: 'var(--secondary-colour)',
                  color: 'var(--text-colour)'
                }}
              >
                Cancel
              </button>
              
              <button
                onClick={handleSubmit}
                disabled={!canSubmit()}
                className="px-6 py-2 text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ 
                  backgroundColor: canSubmit() ? 'var(--primary-colour)' : 'var(--secondary-colour)'
                }}
              >
                Save Preferences
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}