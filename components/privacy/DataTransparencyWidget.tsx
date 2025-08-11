'use client';

import React, { useState } from 'react';
import { useConsent } from '@/lib/contexts/ConsentContext';
import { PrivacyAuditLog, ConsentRecord } from '@/lib/types/privacy';

interface DataUsageStatsProps {
  className?: string;
}

export function DataUsageStats({ className = '' }: DataUsageStatsProps) {
  const { consentState, getConsentHistory } = useConsent();
  const consentHistory = getConsentHistory();

  // MOCK_ONLY - In real app, would fetch from secure backend
  const mockStats = {
    dataPointsCollected: 127,
    lastDataAccess: '2024-01-15T14:30:00Z',
    dataRetentionDays: 365,
    encryptionStatus: 'AES-256',
    anonymizationLevel: 'Full',
    thirdPartySharing: 'None'
  };

  return (
    <div className={`bg-white border border-greyscale-200 rounded-lg p-6 ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-heading" style={{ fontSize: '18px', lineHeight: '24px', fontWeight: 600 }}>Your Data Usage</h3>
        <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
          Fully Protected
        </span>
      </div>

      <div className="space-y-4">
        <div className="flex justify-between items-center py-2 border-b border-greyscale-100">
          <span className="text-sm" style={{ color: 'var(--text-colour)' }}>Data Points Collected</span>
          <span className="text-sm font-medium">{mockStats.dataPointsCollected}</span>
        </div>

        <div className="flex justify-between items-center py-2 border-b border-greyscale-100">
          <span className="text-sm" style={{ color: 'var(--text-colour)' }}>Last Data Access</span>
          <span className="text-sm font-medium">
            {new Date(mockStats.lastDataAccess).toISOString().split('T')[0]}
          </span>
        </div>

        <div className="flex justify-between items-center py-2 border-b border-greyscale-100">
          <span className="text-sm" style={{ color: 'var(--text-colour)' }}>Data Retention</span>
          <span className="text-sm font-medium">{mockStats.dataRetentionDays} days</span>
        </div>

        <div className="flex justify-between items-center py-2 border-b border-greyscale-100">
          <span className="text-sm" style={{ color: 'var(--text-colour)' }}>Encryption</span>
          <span className="text-sm font-medium text-green-600">{mockStats.encryptionStatus}</span>
        </div>

        <div className="flex justify-between items-center py-2 border-b border-greyscale-100">
          <span className="text-sm" style={{ color: 'var(--text-colour)' }}>Anonymization</span>
          <span className="text-sm font-medium text-green-600">{mockStats.anonymizationLevel}</span>
        </div>

        <div className="flex justify-between items-center py-2">
          <span className="text-sm" style={{ color: 'var(--text-colour)' }}>Third-party Sharing</span>
          <span className="text-sm font-medium text-green-600">{mockStats.thirdPartySharing}</span>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-greyscale-200">
        <p className="text-xs" style={{ color: 'var(--text-colour)' }}>
          All data is processed according to Canadian privacy laws (PIPEDA/PHIPA)
        </p>
      </div>
    </div>
  );
}

interface ConsentOverviewProps {
  className?: string;
}

export function ConsentOverview({ className = '' }: ConsentOverviewProps) {
  const { consentState } = useConsent();

  const consentItems = [
    { key: 'dataCollection', label: 'Wellness Data Collection', icon: '📊', required: true },
    { key: 'analytics', label: 'Usage Analytics', icon: '📈', required: false },
    { key: 'peerForum', label: 'Peer Forum', icon: '💬', required: false },
    { key: 'therapistBooking', label: 'Therapy Booking', icon: '🩺', required: false },
    { key: 'notifications', label: 'Notifications', icon: '🔔', required: false }
  ];

  const grantedCount = Object.values(consentState).filter(Boolean).length - 1; // Exclude lastUpdated
  const totalCount = consentItems.length;

  return (
    <div className={`bg-white border border-greyscale-200 rounded-lg p-6 ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-heading" style={{ fontSize: '18px', lineHeight: '24px', fontWeight: 600 }}>Consent Status</h3>
        <div className="text-sm" style={{ color: 'var(--text-colour)' }}>
          {grantedCount} of {totalCount} granted
        </div>
      </div>

      <div className="space-y-3">
        {consentItems.map((item) => {
          const isGranted = consentState[item.key as keyof typeof consentState] as boolean;
          
          return (
            <div key={item.key} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <span className="text-lg">{item.icon}</span>
                <div>
                  <div className="text-sm font-medium text-heading">
                    {item.label}
                    {item.required && (
                      <span className="ml-2 px-1 py-0.5 bg-red-100 text-red-800 text-xs rounded">
                        Required
                      </span>
                    )}
                  </div>
                </div>
              </div>
              
              <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                isGranted 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-greyscale-100 text-greyscale-600'
              }`}>
                {isGranted ? 'Granted' : 'Not Granted'}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-4 pt-4 border-t border-greyscale-200">
        <p className="text-xs" style={{ color: 'var(--text-colour)' }}>
          Last updated: {new Date(consentState.lastUpdated).toISOString().replace('T', ' ').split('.')[0]}
        </p>
      </div>
    </div>
  );
}

interface PrivacyTimelineProps {
  className?: string;
}

export function PrivacyTimeline({ className = '' }: PrivacyTimelineProps) {
  const { getConsentHistory } = useConsent();
  const [showAll, setShowAll] = useState(false);
  
  const consentHistory = getConsentHistory();
  const displayHistory = showAll ? consentHistory : consentHistory.slice(0, 5);

  // MOCK_ONLY - Add some system events for demonstration
  const mockSystemEvents = [
    {
      id: 'sys_1',
      timestamp: new Date(Date.now() - 86400000).toISOString(), // 1 day ago
      action: 'account_created',
      details: 'Account created with privacy-first defaults'
    },
    {
      id: 'sys_2', 
      timestamp: new Date(Date.now() - 3600000).toISOString(), // 1 hour ago
      action: 'data_encrypted',
      details: 'All personal data encrypted at rest'
    }
  ];

  const allEvents = [...consentHistory, ...mockSystemEvents]
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

  const displayEvents = showAll ? allEvents : allEvents.slice(0, 6);

  const getEventIcon = (event: any) => {
    if (event.consentType) {
      return event.granted ? '✅' : '❌';
    }
    
    switch (event.action) {
      case 'account_created': return '🆕';
      case 'data_encrypted': return '🔒';
      default: return '📝';
    }
  };

  const getEventDescription = (event: any) => {
    if (event.consentType) {
      return `${event.granted ? 'Granted' : 'Revoked'} consent for ${event.consentType.replace('_', ' ')}`;
    }
    
    return event.details;
  };

  return (
    <div className={`bg-white border border-greyscale-200 rounded-lg p-6 ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-heading" style={{ fontSize: '18px', lineHeight: '24px', fontWeight: 600 }}>Privacy Timeline</h3>
        <button
          onClick={() => setShowAll(!showAll)}
          className="text-sm text-primary hover:text-secondary"
        >
          {showAll ? 'Show Less' : 'Show All'}
        </button>
      </div>

      {displayEvents.length === 0 ? (
        <p className="text-center py-8" style={{ color: 'var(--text-colour)' }}>No privacy events recorded</p>
      ) : (
        <div className="space-y-4">
          {displayEvents.map((event) => (
            <div key={event.id} className="flex items-start space-x-3">
              <div className="flex-shrink-0 mt-1">
                <span className="text-lg">{getEventIcon(event)}</span>
              </div>
              
              <div className="flex-1 min-w-0">
                <p className="text-sm text-heading">
                  {getEventDescription(event)}
                </p>
                <p className="text-xs mt-1" style={{ color: 'var(--text-colour)' }}>
                  {new Date(event.timestamp).toISOString().replace('T', ' ').split('.')[0]}
                </p>
              </div>
            </div>
          ))}
          
          {!showAll && allEvents.length > displayEvents.length && (
            <div className="text-center pt-2">
              <span className="text-xs" style={{ color: 'var(--text-colour)' }}>
                {allEvents.length - displayEvents.length} more events
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// Combined transparency dashboard
interface DataTransparencyDashboardProps {
  className?: string;
}

export function DataTransparencyDashboard({ className = '' }: DataTransparencyDashboardProps) {
  return (
    <div className={`space-y-6 ${className}`}>
      <DataUsageStats />
      
      <PrivacyTimeline />
      
      {/* Privacy Rights Summary */}
      <div className="bg-info-background border border-info-light rounded-lg p-6">
        <h3 className="text-heading mb-3" style={{ fontSize: '20px', lineHeight: '28px', fontWeight: 600 }}>Your Privacy Rights</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4" style={{ fontSize: '14px', lineHeight: '20px', color: 'var(--text-colour)' }}>
          <div className="flex items-center space-x-2">
            <span className="text-primary">📋</span>
            <span>Access all your data</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-brand">✏️</span>
            <span>Correct any errors</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-brand">🗑️</span>
            <span>Delete your data</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-brand">📤</span>
            <span>Export your data</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-brand">🚫</span>
            <span>Restrict processing</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-brand">🔄</span>
            <span>Data portability</span>
          </div>
        </div>
        
        <div className="mt-4 pt-4 border-t border-info-light">
          <button className="text-primary hover:text-secondary font-medium" style={{ fontSize: '14px', lineHeight: '20px' }}>
            Exercise Your Rights →
          </button>
        </div>
      </div>
    </div>
  );
}