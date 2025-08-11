import { AnonymizedCaregiver, AggregateMetrics } from '@/lib/types/privacy';

// MOCK_ONLY - Replace with secure backend calculations

export interface RiskDistribution {
  lowRisk: number;      // 0-49
  mediumRisk: number;   // 50-79
  highRisk: number;     // 80-100
  noData: number;       // No risk score
}

export interface EmployeeTypeBreakdown {
  PSW: number;
  RN: number;
  RPN: number;
  'Clinical Leader': number;
}

export interface ServiceAreaMetrics {
  [area: string]: {
    totalCaregivers: number;
    averageRiskScore: number;
    participationRate: number;
    highRiskCount: number;
  };
}

export function calculateRiskDistribution(caregivers: AnonymizedCaregiver[]): RiskDistribution {
  const distribution = {
    lowRisk: 0,
    mediumRisk: 0,
    highRisk: 0,
    noData: 0
  };

  caregivers.forEach(caregiver => {
    if (caregiver.riskScore === undefined) {
      distribution.noData++;
    } else if (caregiver.riskScore < 50) {
      distribution.lowRisk++;
    } else if (caregiver.riskScore < 80) {
      distribution.mediumRisk++;
    } else {
      distribution.highRisk++;
    }
  });

  return distribution;
}

export function calculateEmployeeTypeBreakdown(caregivers: AnonymizedCaregiver[]): EmployeeTypeBreakdown {
  const breakdown: EmployeeTypeBreakdown = {
    PSW: 0,
    RN: 0,
    RPN: 0,
    'Clinical Leader': 0
  };

  caregivers.forEach(caregiver => {
    breakdown[caregiver.employeeType]++;
  });

  return breakdown;
}

export function calculateAverageRiskScore(caregivers: AnonymizedCaregiver[]): number {
  const withRiskData = caregivers.filter(c => c.riskScore !== undefined);
  
  if (withRiskData.length === 0) return 0;

  const totalRisk = withRiskData.reduce((sum, caregiver) => sum + (caregiver.riskScore || 0), 0);
  return Math.round(totalRisk / withRiskData.length);
}

export function calculateParticipationRate(caregivers: AnonymizedCaregiver[]): number {
  const activeWithData = caregivers.filter(c => 
    c.isActive && c.checkInCount > 0
  ).length;

  const totalActive = caregivers.filter(c => c.isActive).length;
  
  if (totalActive === 0) return 0;
  
  return Math.round((activeWithData / totalActive) * 100);
}

export function calculateServiceAreaMetrics(caregivers: AnonymizedCaregiver[]): ServiceAreaMetrics {
  const areaGroups = caregivers.reduce((groups, caregiver) => {
    const area = caregiver.serviceArea;
    if (!groups[area]) {
      groups[area] = [];
    }
    groups[area].push(caregiver);
    return groups;
  }, {} as Record<string, AnonymizedCaregiver[]>);

  const metrics: ServiceAreaMetrics = {};

  Object.entries(areaGroups).forEach(([area, areaCaregivers]) => {
    const totalCaregivers = areaCaregivers.length;
    const averageRiskScore = calculateAverageRiskScore(areaCaregivers);
    const participationRate = calculateParticipationRate(areaCaregivers);
    const highRiskCount = areaCaregivers.filter(c => 
      c.riskScore !== undefined && c.riskScore >= 80
    ).length;

    metrics[area] = {
      totalCaregivers,
      averageRiskScore,
      participationRate,
      highRiskCount
    };
  });

  return metrics;
}

export function generateAggregateMetrics(
  caregivers: AnonymizedCaregiver[], 
  cohortId: string = 'default',
  cohortName: string = 'All Caregivers'
): AggregateMetrics {
  const totalCaregivers = caregivers.length;
  const averageRiskScore = calculateAverageRiskScore(caregivers);
  const participationRate = calculateParticipationRate(caregivers);
  
  const riskDistribution = calculateRiskDistribution(caregivers);

  return {
    cohortId,
    cohortName,
    totalCaregivers,
    averageRiskScore,
    participationRate,
    highRiskCount: riskDistribution.highRisk,
    mediumRiskCount: riskDistribution.mediumRisk,
    lowRiskCount: riskDistribution.lowRisk,
    lastUpdated: new Date().toISOString()
  };
}

// Time-based aggregations for trend analysis
export interface TrendData {
  date: string;
  averageRiskScore: number;
  participationRate: number;
  totalCheckIns: number;
}

export function generateMockTrendData(days: number = 30): TrendData[] {
  // MOCK_ONLY - Generate realistic trend data for visualization
  const trends: TrendData[] = [];
  const baseRisk = 45;
  const baseParticipation = 75;

  for (let i = days - 1; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);

    // Add some realistic variation
    const riskVariation = (Math.random() - 0.5) * 20; // ±10 points
    const participationVariation = (Math.random() - 0.5) * 30; // ±15 points
    
    trends.push({
      date: date.toISOString().split('T')[0],
      averageRiskScore: Math.max(0, Math.min(100, Math.round(baseRisk + riskVariation))),
      participationRate: Math.max(0, Math.min(100, Math.round(baseParticipation + participationVariation))),
      totalCheckIns: Math.floor(Math.random() * 100) + 50 // 50-150 check-ins per day
    });
  }

  return trends;
}

// Privacy-safe cohort comparison
export function compareCohortsPrivately(
  cohortA: AnonymizedCaregiver[],
  cohortB: AnonymizedCaregiver[],
  cohortAName: string = 'Cohort A',
  cohortBName: string = 'Cohort B'
): {
  cohortA: AggregateMetrics;
  cohortB: AggregateMetrics;
  comparison: {
    riskScoreDifference: number;
    participationRateDifference: number;
    significantDifference: boolean;
  };
} {
  const metricsA = generateAggregateMetrics(cohortA, 'cohort_a', cohortAName);
  const metricsB = generateAggregateMetrics(cohortB, 'cohort_b', cohortBName);

  const riskScoreDifference = metricsA.averageRiskScore - metricsB.averageRiskScore;
  const participationRateDifference = metricsA.participationRate - metricsB.participationRate;

  // Simple significance test (in real app, would use proper statistical tests)
  const significantDifference = Math.abs(riskScoreDifference) > 10 || 
                               Math.abs(participationRateDifference) > 15;

  return {
    cohortA: metricsA,
    cohortB: metricsB,
    comparison: {
      riskScoreDifference,
      participationRateDifference,
      significantDifference
    }
  };
}

// Alert generation based on aggregated data
export interface PrivacyAlert {
  id: string;
  level: 'info' | 'warning' | 'critical';
  title: string;
  description: string;
  timestamp: string;
  cohortId?: string;
}

export function generatePrivacyAlerts(caregivers: AnonymizedCaregiver[]): PrivacyAlert[] {
  const alerts: PrivacyAlert[] = [];
  const metrics = generateAggregateMetrics(caregivers);

  // High risk concentration alert
  if (metrics.highRiskCount > 0 && (metrics.highRiskCount / metrics.totalCaregivers) > 0.2) {
    alerts.push({
      id: `alert_high_risk_${Date.now()}`,
      level: 'warning',
      title: 'Elevated Risk Levels Detected',
      description: `${metrics.highRiskCount} caregivers showing high risk scores (${Math.round((metrics.highRiskCount / metrics.totalCaregivers) * 100)}% of cohort)`,
      timestamp: new Date().toISOString(),
      cohortId: metrics.cohortId
    });
  }

  // Low participation alert
  if (metrics.participationRate < 50) {
    alerts.push({
      id: `alert_low_participation_${Date.now()}`,
      level: 'info',
      title: 'Low Participation Rate',
      description: `Only ${metrics.participationRate}% of active caregivers are participating in wellness check-ins`,
      timestamp: new Date().toISOString(),
      cohortId: metrics.cohortId
    });
  }

  // Critical risk alert
  if (metrics.averageRiskScore > 75) {
    alerts.push({
      id: `alert_critical_risk_${Date.now()}`,
      level: 'critical',
      title: 'Critical Risk Level',
      description: `Average risk score of ${metrics.averageRiskScore} indicates urgent intervention needed`,
      timestamp: new Date().toISOString(),
      cohortId: metrics.cohortId
    });
  }

  return alerts;
}