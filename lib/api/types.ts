// PRD.md Epic P1-P2 | design.md N/A | architecture.md Section 6.1
// API request/response types per architecture.md specifications

export interface CheckinRequest {
  mood: number;
  fatigue: number;
  burnoutAnswers: Record<string, unknown>;
}

export interface CheckinResponse {
  riskScore: number;
  message: string;
  status: 'success' | 'error';
}

export interface DashboardStatsRequest {
  dateRange?: { start: string; end: string };
  serviceArea?: string;
  employeeType?: 'PSW' | 'RN' | 'RPN' | 'Clinical Leader';
}

export interface DashboardStatsResponse {
  aggregatedRiskPercentage: number;
  trends: Array<{ date: string; value: number }>;
  totalCaregivers: number;
  highRiskCount: number;
  participationRate: number;
}

export interface ForumPostRequest {
  content: string;
  tags?: string[];
}

export interface ForumPostResponse {
  status: 'pending_moderation' | 'approved' | 'rejected';
  postId: string;
  estimatedReviewTime: string;
}

export interface SessionBookingRequest {
  availability: string[];
  sessionType: 'individual' | 'group';
}

export interface SessionBookingResponse {
  sessionId: string;
  maskedConfirmation: string;
  anonymousTherapistId: string;
}

export interface RecommendationsRequest {
  riskLevel: 'low' | 'medium' | 'high';
}

export interface RecommendationsResponse {
  recommendations: Array<{
    id: string;
    title: string;
    type: 'micro-learning' | 'resource' | 'exercise';
    estimatedTime: string;
    description?: string;
  }>;
}