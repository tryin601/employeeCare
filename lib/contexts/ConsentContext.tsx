'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { ConsentState, ConsentType, ConsentRecord } from '@/lib/types/privacy';

interface ConsentContextType {
  consentState: ConsentState;
  updateConsent: (type: ConsentType, granted: boolean) => void;
  revokeAllConsent: () => void;
  hasRequiredConsent: () => boolean;
  getConsentHistory: () => ConsentRecord[];
  isConsentGiven: (type: ConsentType) => boolean;
}

const ConsentContext = createContext<ConsentContextType | undefined>(undefined);

const defaultConsentState: ConsentState = {
  dataCollection: false,
  analytics: false,
  peerForum: false,
  therapistBooking: false,
  notifications: false,
  lastUpdated: new Date().toISOString()
};

export function ConsentProvider({ children }: { children: React.ReactNode }) {
  const [consentState, setConsentState] = useState<ConsentState>(defaultConsentState);
  const [consentHistory, setConsentHistory] = useState<ConsentRecord[]>([]);

  // MOCK_ONLY - Load from localStorage, replace with secure backend
  useEffect(() => {
    const saved = localStorage.getItem('consent_state');
    const savedHistory = localStorage.getItem('consent_history');
    
    if (saved) {
      try {
        setConsentState(JSON.parse(saved));
      } catch (error) {
        console.error('Failed to load consent state:', error);
      }
    }
    
    if (savedHistory) {
      try {
        setConsentHistory(JSON.parse(savedHistory));
      } catch (error) {
        console.error('Failed to load consent history:', error);
      }
    }
  }, []);

  // MOCK_ONLY - Save to localStorage, replace with secure backend
  useEffect(() => {
    localStorage.setItem('consent_state', JSON.stringify(consentState));
  }, [consentState]);

  useEffect(() => {
    localStorage.setItem('consent_history', JSON.stringify(consentHistory));
  }, [consentHistory]);

  const updateConsent = (type: ConsentType, granted: boolean) => {
    const newState = {
      ...consentState,
      [mapConsentTypeToKey(type)]: granted,
      lastUpdated: new Date().toISOString()
    };

    setConsentState(newState);

    // Add to consent history
    const record: ConsentRecord = {
      id: `consent_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date().toISOString(),
      consentType: type,
      granted,
      ipAddress: '192.168.1.***', // MOCK_ONLY - Anonymized
      userAgent: 'Mozilla/5.0 (Anonymized)' // MOCK_ONLY - Anonymized
    };

    setConsentHistory(prev => [record, ...prev]);
  };

  const revokeAllConsent = () => {
    const timestamp = new Date().toISOString();
    const newState = {
      dataCollection: false,
      analytics: false,
      peerForum: false,
      therapistBooking: false,
      notifications: false,
      lastUpdated: timestamp
    };

    setConsentState(newState);

    // Add revocation records for all types
    const revocationRecords: ConsentRecord[] = Object.values(ConsentType).map(type => ({
      id: `consent_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      timestamp,
      consentType: type,
      granted: false,
      revokedAt: timestamp,
      ipAddress: '192.168.1.***',
      userAgent: 'Mozilla/5.0 (Anonymized)'
    }));

    setConsentHistory(prev => [...revocationRecords, ...prev]);
  };

  const hasRequiredConsent = (): boolean => {
    // Data collection consent is required for basic functionality
    return consentState.dataCollection;
  };

  const getConsentHistory = (): ConsentRecord[] => {
    return consentHistory;
  };

  const isConsentGiven = (type: ConsentType): boolean => {
    const key = mapConsentTypeToKey(type);
    return consentState[key];
  };

  const mapConsentTypeToKey = (type: ConsentType): keyof Omit<ConsentState, 'lastUpdated'> => {
    switch (type) {
      case ConsentType.DATA_COLLECTION:
        return 'dataCollection';
      case ConsentType.ANALYTICS:
        return 'analytics';
      case ConsentType.PEER_FORUM:
        return 'peerForum';
      case ConsentType.THERAPIST_BOOKING:
        return 'therapistBooking';
      case ConsentType.NOTIFICATIONS:
        return 'notifications';
      default:
        throw new Error(`Unknown consent type: ${type}`);
    }
  };

  const value: ConsentContextType = {
    consentState,
    updateConsent,
    revokeAllConsent,
    hasRequiredConsent,
    getConsentHistory,
    isConsentGiven
  };

  return (
    <ConsentContext.Provider value={value}>
      {children}
    </ConsentContext.Provider>
  );
}

export function useConsent() {
  const context = useContext(ConsentContext);
  if (context === undefined) {
    throw new Error('useConsent must be used within a ConsentProvider');
  }
  return context;
}