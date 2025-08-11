// PRD.md Epic P1-P2 | design.md N/A | architecture.md Section 6.1
// MOCK_ONLY - API client structure prepared for future Supabase integration

// Environment-based configuration (ready for backend implementation)
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'http://localhost:54321';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'mock-key';

// MOCK_ONLY - Placeholder client structure
export const supabase = {
  url: supabaseUrl,
  key: supabaseAnonKey,
  // Will be replaced with actual createClient() when @supabase/supabase-js is installed
};

// MOCK_ONLY - JWT validation helper structure
export async function validateAuth() {
  // TODO: Replace with actual Supabase auth when backend is implemented
  // const { data: { session }, error } = await supabase.auth.getSession();
  throw new Error('Authentication not yet implemented - backend development pending');
}

// MOCK_ONLY - Tenant-aware query helper structure  
export function withTenantFilter(query: unknown, tenantId: string) {
  // TODO: Replace with actual RLS query when Supabase is integrated
  console.log('Mock tenant filter:', { tenantId });
  return query;
}

// MOCK_ONLY - Connection health check structure
export async function healthCheck() {
  // TODO: Replace with actual Supabase health check
  console.log('Mock health check - always returns false until backend is implemented');
  return false;
}

export default supabase;