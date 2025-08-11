export interface AnonymizedCaregiver {
  pseudonymToken: string;
  aggregateGroupId: string;
  employeeType: 'PSW' | 'RN' | 'RPN' | 'Clinical Leader';
  serviceArea: string;
  riskScore?: number;
  lastCheckInDate?: string;
  checkInCount: number;
  enrollmentDate: string;
  isActive: boolean;
  yearsOfService?: number;
  clientLoad?: number;
}

export interface ConsentRecord {
  id: string;
  timestamp: string;
  consentType: ConsentType;
  granted: boolean;
  revokedAt?: string;
  ipAddress?: string;
  userAgent?: string;
}

export enum ConsentType {
  DATA_COLLECTION = 'data_collection',
  ANALYTICS = 'analytics',
  PEER_FORUM = 'peer_forum',
  THERAPIST_BOOKING = 'therapist_booking',
  NOTIFICATIONS = 'notifications'
}

export interface ConsentState {
  dataCollection: boolean;
  analytics: boolean;
  peerForum: boolean;
  therapistBooking: boolean;
  notifications: boolean;
  lastUpdated: string;
}

export interface AggregateMetrics {
  cohortId: string;
  cohortName: string;
  totalCaregivers: number;
  averageRiskScore: number;
  participationRate: number;
  highRiskCount: number;
  mediumRiskCount: number;
  lowRiskCount: number;
  lastUpdated: string;
}

export interface PrivacyAuditLog {
  id: string;
  timestamp: string;
  action: AuditAction;
  details: string;
  pseudonymToken?: string;
}

export enum AuditAction {
  CONSENT_GRANTED = 'consent_granted',
  CONSENT_REVOKED = 'consent_revoked',
  DATA_ACCESSED = 'data_accessed',
  DATA_EXPORTED = 'data_exported',
  DATA_DELETED = 'data_deleted',
  SETTINGS_CHANGED = 'settings_changed'
}

export interface TrustScore {
  score: number;
  factors: {
    dataMinimization: boolean;
    encryptionEnabled: boolean;
    anonymizationActive: boolean;
    consentRespected: boolean;
    auditTrailComplete: boolean;
  };
}