// PRD.md Epic P1-P2 | design.md N/A | architecture.md Section 6.1
// API layer entry point with environment-based switching

// Import mock implementations
import {
  submitCheckin as mockSubmitCheckin,
  getDashboardStats as mockGetDashboardStats,
  submitForumPost as mockSubmitForumPost,
  bookSession as mockBookSession,
  getRecommendations as mockGetRecommendations
} from './mock-endpoints';

// TODO: Import real implementations when Supabase is configured
// import {
//   submitCheckin as realSubmitCheckin,
//   getDashboardStats as realGetDashboardStats,
//   submitForumPost as realSubmitForumPost,
//   bookSession as realBookSession,
//   getRecommendations as realGetRecommendations
// } from './supabase-endpoints';

// Environment-based API selection
const isDevelopment = process.env.NODE_ENV === 'development';
const useMockAPI = isDevelopment || process.env.NEXT_PUBLIC_USE_MOCK_API === 'true';

// Export API functions with environment switching
export const submitCheckin = useMockAPI ? mockSubmitCheckin : mockSubmitCheckin; // : realSubmitCheckin;
export const getDashboardStats = useMockAPI ? mockGetDashboardStats : mockGetDashboardStats; // : realGetDashboardStats;
export const submitForumPost = useMockAPI ? mockSubmitForumPost : mockSubmitForumPost; // : realSubmitForumPost;
export const bookSession = useMockAPI ? mockBookSession : mockBookSession; // : realBookSession;
export const getRecommendations = useMockAPI ? mockGetRecommendations : mockGetRecommendations; // : realGetRecommendations;

// Re-export types
export type * from './types';

// Re-export client for direct access when needed
export { default as supabase } from './client';