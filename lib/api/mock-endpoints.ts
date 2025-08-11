// PRD.md Epic P1-P2 | design.md N/A | architecture.md Section 6.1
// MOCK_ONLY - Mock endpoint implementations per architecture.md specifications

import { 
  CheckinRequest, 
  CheckinResponse, 
  DashboardStatsRequest, 
  DashboardStatsResponse,
  ForumPostRequest,
  ForumPostResponse,
  SessionBookingRequest,
  SessionBookingResponse,
  RecommendationsRequest,
  RecommendationsResponse
} from './types';
import { generatePseudonymToken } from '@/utils/pseudonym';
import { mockCaregivers } from '@/mock/data/generator';

// architecture.md Section 6.1 - /submit-checkin endpoint
export async function submitCheckin(data: CheckinRequest): Promise<CheckinResponse> {
  // MOCK_ONLY - Replace with Supabase call
  
  // Simulate processing delay
  await new Promise(resolve => setTimeout(resolve, 800));
  
  // Calculate basic risk score from inputs
  const { mood, fatigue, burnoutAnswers } = data;
  const moodScore = (10 - mood) * 10; // Invert mood scale
  const fatigueScore = fatigue * 10;
  const burnoutScore = Object.values(burnoutAnswers).reduce((sum: number, val: any) => sum + (Number(val) || 0), 0);
  
  const riskScore = Math.min(100, Math.round((moodScore + fatigueScore + burnoutScore) / 3));
  
  return {
    riskScore,
    message: riskScore >= 80 ? "High risk detected - support resources available" : 
             riskScore >= 50 ? "Medium risk - consider wellness resources" :
             "Low risk - keep up the good work!",
    status: 'success'
  };
}

// architecture.md Section 6.1 - /get-dashboard-stats endpoint  
export async function getDashboardStats(filters: DashboardStatsRequest): Promise<DashboardStatsResponse> {
  // MOCK_ONLY - Replace with Supabase call
  
  // Simulate cache/replica read delay
  await new Promise(resolve => setTimeout(resolve, 300));
  
  // Filter mock data based on request
  let filteredCaregivers = mockCaregivers;
  
  if (filters.serviceArea) {
    filteredCaregivers = filteredCaregivers.filter(c => c.serviceArea === filters.serviceArea);
  }
  
  if (filters.employeeType) {
    filteredCaregivers = filteredCaregivers.filter(c => c.employeeType === filters.employeeType);
  }
  
  // Calculate aggregated stats
  const totalCaregivers = filteredCaregivers.length;
  const caregiversWithRisk = filteredCaregivers.filter(c => c.riskScore !== undefined);
  const averageRisk = caregiversWithRisk.length > 0 
    ? Math.round(caregiversWithRisk.reduce((sum, c) => sum + (c.riskScore || 0), 0) / caregiversWithRisk.length)
    : 0;
  
  const highRiskCount = caregiversWithRisk.filter(c => (c.riskScore || 0) >= 80).length;
  const participationRate = Math.round((caregiversWithRisk.length / totalCaregivers) * 100);
  
  // Generate mock trend data
  const trends = Array.from({ length: 7 }, (_, i) => ({
    date: new Date(Date.now() - (6 - i) * 24 * 60 * 60 * 1000).toISOString(),
    value: averageRisk + Math.floor(Math.random() * 20) - 10
  }));
  
  return {
    aggregatedRiskPercentage: averageRisk,
    trends,
    totalCaregivers,
    highRiskCount,
    participationRate
  };
}

// architecture.md Section 6.1 - /submit-forum-post endpoint
export async function submitForumPost(data: ForumPostRequest): Promise<ForumPostResponse> {
  // MOCK_ONLY - Replace with Supabase call
  
  // Simulate moderation queue processing
  await new Promise(resolve => setTimeout(resolve, 500));
  
  // Basic content validation
  const containsPersonalInfo = /\b(name|phone|address|email)\b/i.test(data.content);
  const containsClientInfo = /\b(client|patient|Mr\.|Ms\.|Mrs\.)\b/i.test(data.content);
  
  if (containsPersonalInfo || containsClientInfo) {
    return {
      status: 'rejected',
      postId: generatePseudonymToken(),
      estimatedReviewTime: 'Immediate - Privacy violation detected'
    };
  }
  
  return {
    status: 'pending_moderation',
    postId: generatePseudonymToken(),
    estimatedReviewTime: '2 hours'
  };
}

// architecture.md Section 6.1 - /book-session endpoint
export async function bookSession(data: SessionBookingRequest): Promise<SessionBookingResponse> {
  // MOCK_ONLY - Replace with Supabase call
  
  // Simulate booking system delay
  await new Promise(resolve => setTimeout(resolve, 1200));
  
  // Generate anonymous session details
  const sessionId = generatePseudonymToken();
  const therapistId = `ANON_T_${Math.random().toString(36).substr(2, 8)}`;
  
  // Select first available slot
  const selectedSlot = data.availability[0];
  const confirmation = `${data.sessionType === 'individual' ? 'Individual' : 'Group'} session scheduled for ${new Date(selectedSlot).toISOString().split('T')[0]}`;
  
  return {
    sessionId,
    maskedConfirmation: confirmation,
    anonymousTherapistId: therapistId
  };
}

// architecture.md Section 6.1 - /get-recommendations endpoint
export async function getRecommendations(riskLevel: RecommendationsRequest['riskLevel']): Promise<RecommendationsResponse> {
  // MOCK_ONLY - Replace with Supabase call
  
  // Simulate recommendation engine processing
  await new Promise(resolve => setTimeout(resolve, 400));
  
  const recommendationSets = {
    low: [
      { id: 'rec_low_1', title: '5-Minute Gratitude Practice', type: 'exercise' as const, estimatedTime: '5 minutes', description: 'Quick daily gratitude exercise' },
      { id: 'rec_low_2', title: 'Wellness Newsletter', type: 'resource' as const, estimatedTime: '10 minutes', description: 'Weekly wellness tips for caregivers' }
    ],
    medium: [
      { id: 'rec_med_1', title: 'Stress Management Techniques', type: 'micro-learning' as const, estimatedTime: '15 minutes', description: 'Evidence-based stress reduction methods' },
      { id: 'rec_med_2', title: 'Progressive Muscle Relaxation', type: 'exercise' as const, estimatedTime: '12 minutes', description: 'Guided relaxation exercise' },
      { id: 'rec_med_3', title: 'Caregiver Support Resources', type: 'resource' as const, estimatedTime: '5 minutes', description: 'Local and online support options' }
    ],
    high: [
      { id: 'rec_high_1', title: 'Burnout Recovery Module', type: 'micro-learning' as const, estimatedTime: '20 minutes', description: 'Comprehensive burnout prevention strategies' },
      { id: 'rec_high_2', title: 'Emergency Self-Care Kit', type: 'resource' as const, estimatedTime: '3 minutes', description: 'Quick-access crisis support tools' },
      { id: 'rec_high_3', title: 'Anonymous Peer Support', type: 'resource' as const, estimatedTime: 'Variable', description: 'Connect with peers experiencing similar challenges' },
      { id: 'rec_high_4', title: 'Mindfulness for Caregivers', type: 'exercise' as const, estimatedTime: '10 minutes', description: 'Mindfulness practice designed for healthcare workers' }
    ]
  };
  
  return {
    recommendations: recommendationSets[riskLevel] || recommendationSets.low
  };
}