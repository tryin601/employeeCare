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

export function generatePseudonym(): string {
  // MOCK_ONLY - Replace with secure random generation
  const adj = adjectives[Math.floor(Math.random() * adjectives.length)];
  const noun = nouns[Math.floor(Math.random() * nouns.length)];
  const num = Math.floor(Math.random() * 1000);
  
  return `${adj}${noun}${num}`;
}

export function generatePseudonymToken(): string {
  // MOCK_ONLY - Replace with cryptographically secure token
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).substring(2, 8);
  return `PSE_${timestamp}_${random}`.toUpperCase();
}

export function maskIdentifier(input: string, visibleChars: number = 4): string {
  if (input.length <= visibleChars) return input;
  
  const visible = input.substring(0, visibleChars);
  const masked = '*'.repeat(Math.min(8, input.length - visibleChars));
  
  return `${visible}${masked}`;
}

export function generateAggregateGroupId(department?: string, shift?: string): string {
  // MOCK_ONLY - Generate group IDs for aggregation
  const dept = department || 'GENERAL';
  const shiftCode = shift || 'ALL';
  const hash = Math.random().toString(36).substring(2, 6).toUpperCase();
  
  return `GRP_${dept}_${shiftCode}_${hash}`;
}

export function isValidPseudonymToken(token: string): boolean {
  return /^PSE_[A-Z0-9]+_[A-Z0-9]+$/.test(token);
}