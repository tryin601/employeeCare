'use client';

import { useConsent } from '@/lib/contexts/ConsentContext';
import { ConsentType } from '@/lib/types/privacy';

interface ConsentGateResult {
  canAccess: boolean;
  missingConsents: ConsentType[];
  showConsentModal: boolean;
}

export function useConsentGate(requiredConsents: ConsentType[]): ConsentGateResult {
  const { consentState, isConsentGiven } = useConsent();

  const missingConsents = requiredConsents.filter(type => !isConsentGiven(type));
  const canAccess = missingConsents.length === 0;
  const showConsentModal = !canAccess;

  return {
    canAccess,
    missingConsents,
    showConsentModal
  };
}

export function useDataCollectionGate(): ConsentGateResult {
  return useConsentGate([ConsentType.DATA_COLLECTION]);
}

export function useAnalyticsGate(): ConsentGateResult {
  return useConsentGate([ConsentType.DATA_COLLECTION, ConsentType.ANALYTICS]);
}

export function usePeerForumGate(): ConsentGateResult {
  return useConsentGate([ConsentType.DATA_COLLECTION, ConsentType.PEER_FORUM]);
}

export function useTherapistBookingGate(): ConsentGateResult {
  return useConsentGate([ConsentType.DATA_COLLECTION, ConsentType.THERAPIST_BOOKING]);
}

// Hook for components that need to respect consent boundaries
export function useConsentProtectedData<T>(
  data: T, 
  requiredConsent: ConsentType
): T | null {
  const { isConsentGiven } = useConsent();
  
  return isConsentGiven(requiredConsent) ? data : null;
}

// Hook for logging consent-protected actions
export function useConsentProtectedAction() {
  const { hasRequiredConsent } = useConsent();
  
  return {
    canPerformAction: hasRequiredConsent(),
    executeWithConsentCheck: <T extends any[], R>(
      action: (...args: T) => R,
      fallback?: () => R
    ) => (...args: T): R => {
      if (hasRequiredConsent()) {
        return action(...args);
      }
      
      if (fallback) {
        return fallback();
      }
      
      throw new Error('Action requires consent');
    }
  };
}