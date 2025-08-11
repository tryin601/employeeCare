'use client';

import React, { useState } from 'react';
import { useConsent } from '@/lib/contexts/ConsentContext';
import { ConsentType, ConsentRecord } from '@/lib/types/privacy';

const consentInfo = {
  [ConsentType.DATA_COLLECTION]: {
    title: 'Wellness Data Collection',
    description: 'Collection of anonymized wellness check-in responses',
    icon: '📊',
    required: true
  },
  [ConsentType.ANALYTICS]: {
    title: 'Usage Analytics',
    description: 'Anonymous platform usage statistics',
    icon: '📈',
    required: false
  },
  [ConsentType.PEER_FORUM]: {
    title: 'Anonymous Peer Forum',
    description: 'Participation in anonymous peer support discussions',
    icon: '💬',
    required: false
  },
  [ConsentType.THERAPIST_BOOKING]: {
    title: 'Anonymous Therapy Sessions',
    description: 'Booking of anonymous therapy sessions',
    icon: '🩺',
    required: false
  },
  [ConsentType.NOTIFICATIONS]: {
    title: 'Wellness Notifications',
    description: 'Gentle reminders and wellness resources',
    icon: '🔔',
    required: false
  }
};

export default function ConsentSettings() {
  const { consentState, updateConsent, revokeAllConsent, getConsentHistory } = useConsent();
  const [showHistory, setShowHistory] = useState(false);
  const [showRevokeConfirm, setShowRevokeConfirm] = useState(false);

  const consentHistory = getConsentHistory();

  const handleConsentToggle = (type: ConsentType, granted: boolean) => {
    if (consentInfo[type].required && !granted) {
      return; // Cannot revoke required consent
    }
    updateConsent(type, granted);
  };

  const handleRevokeAll = () => {
    revokeAllConsent();
    setShowRevokeConfirm(false);
  };

  const formatDate = (dateString: string) => {
    // Use ISO format to avoid hydration mismatch
    return new Date(dateString).toISOString().replace('T', ' ').split('.')[0];
  };

  const getConsentStatusColor = (granted: boolean) => {
    return granted ? 'text-success-dark' : 'text-emergency-dark';
  };

  const getConsentStatusBg = (granted: boolean) => {
    return granted ? 'bg-success-background border-success-light' : 'bg-greyscale-50 border-greyscale-200';
  };

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-4">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-heading mb-2" style={{ fontSize: '24px', lineHeight: '32px', fontWeight: 600 }}>Privacy & Consent Settings</h1>
        <p style={{ fontSize: '16px', lineHeight: '24px', color: 'var(--text-colour)' }}>
          Manage your data sharing preferences. You can change these settings at any time.
        </p>
      </div>


      {/* Consent Controls */}
      <div className="bg-white border border-greyscale-200 rounded-lg">
        <div className="p-4 border-b border-greyscale-200">
          <h2 className="text-heading" style={{ fontSize: '24px', lineHeight: '32px', fontWeight: 600 }}>Data Sharing Permissions</h2>
          <p className="mt-1" style={{ fontSize: '16px', lineHeight: '24px', color: 'var(--text-colour)' }}>
            Control what data you share and how it's used
          </p>
        </div>

        <div className="p-4 space-y-3">
          {Object.entries(ConsentType).map(([key, type]) => {
            const info = consentInfo[type];
            // Convert snake_case to camelCase for consent state keys
            const consentKey = type.split('_').map((word, index) => 
              index === 0 ? word.toLowerCase() : word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
            ).join('') as keyof Omit<typeof consentState, 'lastUpdated'>;
            const isGranted = consentState[consentKey] as boolean;
            
            return (
              <div key={type} className={`p-3 rounded-lg border ${getConsentStatusBg(isGranted)}`}>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center space-x-3 flex-1">
                    <span className="text-xl flex-shrink-0">{info.icon}</span>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <h3 className="text-heading" style={{ fontSize: '18px', lineHeight: '26px', fontWeight: 600 }}>{info.title}</h3>
                        {info.required && (
                          <span className="px-2 py-1 bg-emergency-background text-emergency-dark rounded-full" style={{ fontSize: '12px', lineHeight: '16px' }}>
                            Required
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5" style={{ fontSize: '14px', lineHeight: '20px', color: 'var(--text-colour)' }}>{info.description}</p>
                    </div>
                  </div>
                  
                  {/* Toggle aligned to center */}
                  <div className="flex items-center gap-2">
                    <span className={`font-medium ${isGranted ? 'text-primary' : ''}`} style={{ fontSize: '12px', lineHeight: '16px', color: isGranted ? 'var(--primary-colour)' : 'var(--text-colour)' }}>
                      {isGranted ? 'ON' : 'OFF'}
                    </span>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={isGranted}
                        onChange={(e) => handleConsentToggle(type, e.target.checked)}
                        disabled={info.required && isGranted}
                        className="sr-only peer"
                      />
                      <div className={`w-12 h-6 rounded-full relative transition-all duration-200 ${
                        isGranted ? 'bg-primary' : 'bg-greyscale-300'
                      } ${info.required && isGranted ? 'opacity-50 cursor-not-allowed' : ''}`}
                        style={{ backgroundColor: isGranted ? 'var(--primary-colour)' : undefined }}>
                        <div className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow-md transition-transform duration-200 ease-in-out ${
                          isGranted ? 'translate-x-6' : 'translate-x-0'
                        }`}></div>
                      </div>
                    </label>
                  </div>
                </div>
                
                {info.required && (
                  <div className="mt-2 text-emergency-dark" style={{ fontSize: '14px', lineHeight: '20px' }}>
                    ⚠️ Required for platform safety
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-between items-center">
        <button
          onClick={() => setShowHistory(!showHistory)}
          className="px-4 py-2 text-primary hover:text-secondary font-medium"
          style={{ fontSize: '16px', lineHeight: '24px' }}
        >
          {showHistory ? 'Hide' : 'View'} Consent History
        </button>
        
        <button
          onClick={() => setShowRevokeConfirm(true)}
          className="px-4 py-2 bg-emergency text-white rounded-lg hover:bg-emergency-dark"
          style={{ fontSize: '16px', lineHeight: '24px' }}
        >
          Revoke All Non-Required Consents
        </button>
      </div>

      {/* Consent History */}
      {showHistory && (
        <div className="bg-white border border-greyscale-200 rounded-lg">
          <div className="p-6 border-b border-greyscale-200">
            <h2 className="text-heading" style={{ fontSize: '24px', lineHeight: '32px', fontWeight: 600 }}>Consent History</h2>
            <p className="mt-1" style={{ fontSize: '16px', lineHeight: '24px', color: 'var(--text-colour)' }}>
              Complete audit trail of your consent decisions
            </p>
          </div>
          
          <div className="p-6">
            {consentHistory.length === 0 ? (
              <p className="text-center py-8" style={{ fontSize: '16px', lineHeight: '24px', color: 'var(--text-colour)' }}>No consent history available</p>
            ) : (
              <div className="space-y-3">
                {consentHistory.slice(0, 10).map((record: ConsentRecord) => (
                  <div key={record.id} className="flex items-center justify-between p-3 bg-greyscale-50 rounded-lg">
                    <div>
                      <div className="font-medium text-heading" style={{ fontSize: '16px', lineHeight: '24px' }}>
                        {consentInfo[record.consentType]?.title || record.consentType}
                      </div>
                      <div style={{ fontSize: '14px', lineHeight: '20px', color: 'var(--text-colour)' }}>
                        {formatDate(record.timestamp)}
                      </div>
                    </div>
                    <div className={`px-3 py-1 rounded-full font-medium ${
                      record.granted 
                        ? 'bg-success-background text-success-dark' 
                        : 'bg-emergency-background text-emergency-dark'
                    }`} style={{ fontSize: '14px', lineHeight: '20px' }}>
                      {record.granted ? 'Granted' : 'Revoked'}
                    </div>
                  </div>
                ))}
                
                {consentHistory.length > 10 && (
                  <p className="text-center mt-4" style={{ fontSize: '14px', lineHeight: '20px', color: 'var(--text-colour)' }}>
                    Showing 10 most recent entries
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Revoke Confirmation Modal */}
      {showRevokeConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
            <div className="p-6">
              <h3 className="text-heading mb-3" style={{ fontSize: '20px', lineHeight: '28px', fontWeight: 600 }}>
                Revoke All Non-Required Consents?
              </h3>
              <p className="mb-6" style={{ fontSize: '16px', lineHeight: '24px', color: 'var(--text-colour)' }}>
                This will revoke consent for analytics, peer forum, therapy booking, and notifications. 
                Data collection consent cannot be revoked as it's required for platform safety.
              </p>
              
              <div className="flex space-x-3">
                <button
                  onClick={() => setShowRevokeConfirm(false)}
                  className="flex-1 px-4 py-2 border border-greyscale-300 hover:bg-greyscale-50 rounded-lg"
                  style={{ color: 'var(--text-colour)' }}
                  style={{ fontSize: '16px', lineHeight: '24px' }}
                >
                  Cancel
                </button>
                <button
                  onClick={handleRevokeAll}
                  className="flex-1 px-4 py-2 text-white rounded-lg"
                  style={{ backgroundColor: 'var(--primary-colour)' }}
                  style={{ fontSize: '16px', lineHeight: '24px' }}
                >
                  Revoke All
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}