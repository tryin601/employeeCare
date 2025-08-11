const fs = require('fs');
const path = require('path');

// Since we're using TypeScript files, we need to compile them first
console.log('⚠️  Note: Run this script after TypeScript compilation');
console.log('📝 Generating mock data...\n');

// For now, we'll create a simplified version directly
const adjectives = [
  'Caring', 'Gentle', 'Strong', 'Brave', 'Kind',
  'Thoughtful', 'Dedicated', 'Compassionate', 'Resilient', 'Nurturing',
  'Patient', 'Graceful', 'Wise', 'Peaceful', 'Hopeful',
  'Calm', 'Bright', 'Warm', 'Steady', 'Noble'
];

const nouns = [
  'Dove', 'River', 'Mountain', 'Sunrise', 'Beacon',
  'Harbor', 'Garden', 'Bridge', 'Lighthouse', 'Willow',
  'Phoenix', 'Compass', 'Haven', 'Meadow', 'Star',
  'Ocean', 'Forest', 'Valley', 'Cloud', 'Rainbow'
];

// Canadian home health care employee types
const employeeTypes = ['PSW', 'RN', 'RPN', 'Clinical Leader'];
const serviceAreas = ['North', 'South', 'East', 'West', 'Central'];
const clientTypes = ['Senior Care', 'Palliative', 'Post-Acute', 'Chronic Care', 'Rehabilitation'];
const shifts = ['Day', 'Evening', 'Night', 'Weekend'];

function generatePseudonymToken() {
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).substring(2, 8);
  return `PSE_${timestamp}_${random}`.toUpperCase();
}

function generateAggregateGroupId(employeeType, serviceArea) {
  const hash = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `GRP_${employeeType.replace(' ', '')}_${serviceArea}_${hash}`;
}

function generateRiskScore() {
  const rand = Math.random();
  if (rand < 0.6) return Math.floor(Math.random() * 40) + 10;
  if (rand < 0.85) return Math.floor(Math.random() * 30) + 50;
  return Math.floor(Math.random() * 20) + 80;
}

function generateCaregiver(index) {
  const enrollmentDays = Math.floor(Math.random() * 365) + 30;
  const enrollmentDate = new Date();
  enrollmentDate.setDate(enrollmentDate.getDate() - enrollmentDays);
  
  const lastCheckInDays = Math.floor(Math.random() * 14);
  const lastCheckIn = new Date();
  lastCheckIn.setDate(lastCheckIn.getDate() - lastCheckInDays);
  
  const employeeType = employeeTypes[Math.floor(Math.random() * employeeTypes.length)];
  const serviceArea = serviceAreas[Math.floor(Math.random() * serviceAreas.length)];
  const shift = shifts[Math.floor(Math.random() * shifts.length)];
  
  // Adjust risk based on role - Clinical Leaders typically have higher stress
  const roleRiskModifier = employeeType === 'Clinical Leader' ? 1.2 : 
                           employeeType === 'PSW' ? 1.1 : 1.0;
  
  // Calculate years of service from enrollment
  const yearsOfService = Math.floor(enrollmentDays / 365) || 1;
  
  // Client load varies by role
  const clientLoad = employeeType === 'PSW' ? Math.floor(Math.random() * 15) + 5 :
                     employeeType === 'RN' ? Math.floor(Math.random() * 25) + 10 :
                     employeeType === 'RPN' ? Math.floor(Math.random() * 20) + 8 :
                     Math.floor(Math.random() * 50) + 20; // Clinical Leader oversees more
  
  const baseRiskScore = generateRiskScore();
  const adjustedRiskScore = Math.min(100, Math.floor(baseRiskScore * roleRiskModifier));
  
  return {
    pseudonymToken: generatePseudonymToken(),
    aggregateGroupId: generateAggregateGroupId(employeeType, serviceArea),
    employeeType: employeeType,
    serviceArea: serviceArea,
    riskScore: Math.random() > 0.1 ? adjustedRiskScore : null,
    lastCheckInDate: Math.random() > 0.2 ? lastCheckIn.toISOString() : null,
    checkInCount: Math.floor(Math.random() * 50),
    enrollmentDate: enrollmentDate.toISOString(),
    isActive: Math.random() > 0.15,
    yearsOfService: yearsOfService,
    clientLoad: clientLoad
  };
}

function generateConsentRecords(caregivers) {
  const records = [];
  const consentTypes = ['data_collection', 'analytics', 'peer_forum', 'therapist_booking', 'notifications'];
  
  caregivers.forEach(caregiver => {
    if (Math.random() > 0.05) {
      consentTypes.forEach((type, index) => {
        const daysAgo = Math.floor(Math.random() * 90) + index * 10;
        const consentDate = new Date();
        consentDate.setDate(consentDate.getDate() - daysAgo);
        
        const granted = Math.random() > 0.1;
        
        records.push({
          id: `consent_${caregiver.pseudonymToken}_${index}`,
          timestamp: consentDate.toISOString(),
          consentType: type,
          granted,
          ipAddress: '192.168.1.***',
          userAgent: 'Mozilla/5.0 (Anonymized)'
        });
      });
    }
  });
  
  return records;
}

function generateAuditLogs(count) {
  const logs = [];
  const actions = ['consent_granted', 'consent_revoked', 'data_accessed', 'data_exported', 'data_deleted', 'settings_changed'];
  
  for (let i = 0; i < count; i++) {
    const daysAgo = Math.floor(Math.random() * 180);
    const logDate = new Date();
    logDate.setDate(logDate.getDate() - daysAgo);
    
    const action = actions[Math.floor(Math.random() * actions.length)];
    
    logs.push({
      id: `audit_${i}`,
      timestamp: logDate.toISOString(),
      action,
      details: `Mock audit log for ${action}`,
      pseudonymToken: Math.random() > 0.3 ? generatePseudonymToken() : null
    });
  }
  
  return logs.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
}

// Generate data
console.log('👥 Generating 550 caregivers...');
const caregivers = [];
for (let i = 0; i < 550; i++) {
  caregivers.push(generateCaregiver(i));
}

console.log('📋 Generating consent records...');
const consentRecords = generateConsentRecords(caregivers);

console.log('📊 Generating audit logs...');
const auditLogs = generateAuditLogs(1000);

// Create the full dataset
const fullData = {
  metadata: {
    generated: new Date().toISOString(),
    totalCaregivers: caregivers.length,
    totalConsentRecords: consentRecords.length,
    totalAuditLogs: auditLogs.length,
    dataVersion: '1.0.0',
    purpose: 'MOCK_ONLY - Development and testing'
  },
  caregivers,
  consentRecords,
  auditLogs
};

// Save to file
const outputPath = path.join(__dirname, '..', 'mock', 'data', 'fullData.json');
fs.writeFileSync(outputPath, JSON.stringify(fullData, null, 2));

console.log('\n✅ Mock data generated successfully!');
console.log(`📁 Saved to: ${outputPath}`);
console.log(`\n📊 Summary:`);
console.log(`   - Caregivers: ${caregivers.length}`);
console.log(`   - Consent Records: ${consentRecords.length}`);
console.log(`   - Audit Logs: ${auditLogs.length}`);

// Calculate statistics
const activeCount = caregivers.filter(c => c.isActive).length;
const highRiskCount = caregivers.filter(c => c.riskScore && c.riskScore >= 80).length;
const consentedCount = caregivers.filter(c => 
  consentRecords.some(r => r.id.includes(c.pseudonymToken) && r.granted)
).length;

// Employee type breakdown
const employeeBreakdown = {};
employeeTypes.forEach(type => {
  employeeBreakdown[type] = caregivers.filter(c => c.employeeType === type).length;
});

// Service area breakdown
const areaBreakdown = {};
serviceAreas.forEach(area => {
  areaBreakdown[area] = caregivers.filter(c => c.serviceArea === area).length;
});

console.log(`\n📈 Statistics:`);
console.log(`   - Active Caregivers: ${activeCount} (${(activeCount/caregivers.length*100).toFixed(1)}%)`);
console.log(`   - High Risk: ${highRiskCount} (${(highRiskCount/caregivers.length*100).toFixed(1)}%)`);
console.log(`   - With Consent: ${consentedCount} (${(consentedCount/caregivers.length*100).toFixed(1)}%)`);

console.log(`\n👥 Employee Type Distribution:`);
Object.entries(employeeBreakdown).forEach(([type, count]) => {
  console.log(`   - ${type}: ${count} (${(count/caregivers.length*100).toFixed(1)}%)`);
});

console.log(`\n📍 Service Area Distribution:`);
Object.entries(areaBreakdown).forEach(([area, count]) => {
  console.log(`   - ${area}: ${count} (${(count/caregivers.length*100).toFixed(1)}%)`);
});