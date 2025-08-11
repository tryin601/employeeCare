import { AnonymizedCaregiver, ConsentRecord, ConsentType, AuditAction, PrivacyAuditLog } from '@/lib/types/privacy';
import { generatePseudonym, generatePseudonymToken, generateAggregateGroupId } from '@/utils/pseudonym';

// MOCK_ONLY - Mock data generator for development

// Canadian home health care employee types
const employeeTypes = ['PSW', 'RN', 'RPN', 'Clinical Leader'];
const serviceAreas = ['North', 'South', 'East', 'West', 'Central'];
const clientTypes = ['Senior Care', 'Palliative', 'Post-Acute', 'Chronic Care', 'Rehabilitation'];
const shifts = ['Day', 'Evening', 'Night', 'Weekend'];

function generateRiskScore(): number {
  // Generate realistic distribution: most are low-medium risk
  const rand = Math.random();
  if (rand < 0.6) return Math.floor(Math.random() * 40) + 10; // 10-50 (low)
  if (rand < 0.85) return Math.floor(Math.random() * 30) + 50; // 50-80 (medium)
  return Math.floor(Math.random() * 20) + 80; // 80-100 (high)
}

function generateCaregiver(index: number): AnonymizedCaregiver {
  const enrollmentDays = Math.floor(Math.random() * 365) + 30;
  const enrollmentDate = new Date();
  enrollmentDate.setDate(enrollmentDate.getDate() - enrollmentDays);
  
  const lastCheckInDays = Math.floor(Math.random() * 14);
  const lastCheckIn = new Date();
  lastCheckIn.setDate(lastCheckIn.getDate() - lastCheckInDays);
  
  const employeeType = employeeTypes[Math.floor(Math.random() * employeeTypes.length)];
  const serviceArea = serviceAreas[Math.floor(Math.random() * serviceAreas.length)];
  const shift = shifts[Math.floor(Math.random() * shifts.length)];
  
  // Calculate years of service from enrollment
  const yearsOfService = Math.floor(enrollmentDays / 365) || 1;
  
  // Client load varies by role
  const clientLoad = employeeType === 'PSW' ? Math.floor(Math.random() * 15) + 5 :
                     employeeType === 'RN' ? Math.floor(Math.random() * 25) + 10 :
                     employeeType === 'RPN' ? Math.floor(Math.random() * 20) + 8 :
                     Math.floor(Math.random() * 50) + 20; // Clinical Leader oversees more
  
  return {
    pseudonymToken: generatePseudonymToken(),
    aggregateGroupId: generateAggregateGroupId(employeeType, serviceArea),
    employeeType: employeeType as 'PSW' | 'RN' | 'RPN' | 'Clinical Leader',
    serviceArea,
    riskScore: Math.random() > 0.1 ? generateRiskScore() : undefined,
    lastCheckInDate: Math.random() > 0.2 ? lastCheckIn.toISOString() : undefined,
    checkInCount: Math.floor(Math.random() * 50),
    enrollmentDate: enrollmentDate.toISOString(),
    isActive: Math.random() > 0.15,
    yearsOfService,
    clientLoad
  };
}

function generateConsentHistory(pseudonymToken: string): ConsentRecord[] {
  const records: ConsentRecord[] = [];
  const consentTypes = Object.values(ConsentType);
  
  consentTypes.forEach((type, index) => {
    const daysAgo = Math.floor(Math.random() * 90) + index * 10;
    const consentDate = new Date();
    consentDate.setDate(consentDate.getDate() - daysAgo);
    
    const granted = Math.random() > 0.1; // 90% consent rate
    
    records.push({
      id: `consent_${pseudonymToken}_${index}`,
      timestamp: consentDate.toISOString(),
      consentType: type,
      granted,
      ipAddress: '192.168.1.***',
      userAgent: 'Mozilla/5.0 (Anonymized)'
    });
    
    // Add revocation record for some
    if (granted && Math.random() < 0.05) {
      const revokeDate = new Date(consentDate);
      revokeDate.setDate(revokeDate.getDate() + Math.floor(Math.random() * 30));
      
      records.push({
        id: `consent_${pseudonymToken}_${index}_revoke`,
        timestamp: revokeDate.toISOString(),
        consentType: type,
        granted: false,
        revokedAt: revokeDate.toISOString(),
        ipAddress: '192.168.1.***',
        userAgent: 'Mozilla/5.0 (Anonymized)'
      });
    }
  });
  
  return records.sort((a, b) => 
    new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
  );
}

function generateAuditLogs(count: number): PrivacyAuditLog[] {
  const logs: PrivacyAuditLog[] = [];
  const actions = Object.values(AuditAction);
  
  for (let i = 0; i < count; i++) {
    const daysAgo = Math.floor(Math.random() * 180);
    const logDate = new Date();
    logDate.setDate(logDate.getDate() - daysAgo);
    
    const action = actions[Math.floor(Math.random() * actions.length)];
    
    logs.push({
      id: `audit_${i}`,
      timestamp: logDate.toISOString(),
      action,
      details: getAuditDetails(action),
      pseudonymToken: Math.random() > 0.3 ? generatePseudonymToken() : undefined
    });
  }
  
  return logs.sort((a, b) => 
    new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );
}

function getAuditDetails(action: AuditAction): string {
  switch (action) {
    case AuditAction.CONSENT_GRANTED:
      return 'User granted consent for data collection';
    case AuditAction.CONSENT_REVOKED:
      return 'User revoked consent';
    case AuditAction.DATA_ACCESSED:
      return 'Leadership accessed aggregate dashboard';
    case AuditAction.DATA_EXPORTED:
      return 'User exported their data';
    case AuditAction.DATA_DELETED:
      return 'User data deleted upon request';
    case AuditAction.SETTINGS_CHANGED:
      return 'Privacy settings updated';
    default:
      return 'Privacy action performed';
  }
}

export function generateMockCaregivers(count: number = 500): AnonymizedCaregiver[] {
  const caregivers: AnonymizedCaregiver[] = [];
  
  for (let i = 0; i < count; i++) {
    caregivers.push(generateCaregiver(i));
  }
  
  return caregivers;
}

export function generateMockConsentRecords(caregivers: AnonymizedCaregiver[]): ConsentRecord[] {
  const allRecords: ConsentRecord[] = [];
  
  caregivers.forEach(caregiver => {
    if (Math.random() > 0.05) { // 95% have consent records
      allRecords.push(...generateConsentHistory(caregiver.pseudonymToken));
    }
  });
  
  return allRecords;
}

export function generateMockAuditLogs(): PrivacyAuditLog[] {
  return generateAuditLogs(1000); // Generate 1000 audit log entries
}

// Export a ready-to-use dataset
export const mockCaregivers = generateMockCaregivers(550);
export const mockConsentRecords = generateMockConsentRecords(mockCaregivers);
export const mockAuditLogs = generateMockAuditLogs();