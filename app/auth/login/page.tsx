// PRD.md Epic P0-1 | design.md Section 4 | architecture.md Section 3.1
'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader } from '@/components/ui/Card';

/**
 * Login page component following architecture.md Section 3.1 structure
 * Implements authentication flow per architecture.md specifications
 */
export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // MOCK_ONLY - Replace with actual Supabase auth
    setTimeout(() => {
      console.log('Mock login:', { email });
      setIsLoading(false);
      // TODO: Redirect to dashboard after auth implementation
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-light to-white flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <img 
              src="/bayshore-logo.svg" 
              alt="Bayshore HealthCare" 
              className="h-12 w-auto"
            />
          </div>
          <h1 className="text-greyscale-black mb-2" style={{ fontSize: '20px', lineHeight: '28px', fontWeight: 600 }}>EmployeeCare Platform</h1>
          <p className="text-greyscale-700" style={{ fontSize: '16px', lineHeight: '24px' }}>Canadian Home Health Wellness</p>
        </div>

        {/* Login Form */}
        <Card>
          <CardHeader>
            <h2 className="text-greyscale-black text-center" style={{ fontSize: '20px', lineHeight: '28px', fontWeight: 600 }}>Sign In</h2>
            <p className="text-greyscale-700 text-center" style={{ fontSize: '14px', lineHeight: '20px' }}>
              Access your secure wellness dashboard
            </p>
          </CardHeader>
          
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-6">
              {/* Email Field */}
              <div>
                <label htmlFor="email" className="block text-greyscale-black mb-2" style={{ fontSize: '14px', lineHeight: '20px', fontWeight: 600 }}>
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full px-3 py-2 border border-greyscale-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-interactive-focus focus:border-transparent"
                  placeholder="your.email@organization.ca"
                />
              </div>

              {/* Password Field */}
              <div>
                <label htmlFor="password" className="block text-greyscale-black mb-2" style={{ fontSize: '14px', lineHeight: '20px', fontWeight: 600 }}>
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full px-3 py-2 border border-greyscale-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-interactive-focus focus:border-transparent"
                  placeholder="Enter your password"
                />
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                variant="primary"
                size="lg"
                disabled={isLoading}
                className="w-full"
              >
                {isLoading ? 'Signing In...' : 'Sign In'}
              </Button>
            </form>

            {/* Privacy Notice */}
            <div className="mt-6 pt-6 border-t border-greyscale-200">
              <p className="text-greyscale-600 text-center" style={{ fontSize: '12px', lineHeight: '16px' }}>
                By signing in, you acknowledge our commitment to your privacy and data protection
                in accordance with PIPEDA and PHIPA regulations.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Development Notice */}
        <div className="mt-6 bg-warning-background border border-warning-light rounded-lg p-4">
          <div className="flex items-start space-x-2">
            <span className="text-warning-dark">🚧</span>
            <div>
              <p className="text-warning-dark" style={{ fontSize: '14px', lineHeight: '20px', fontWeight: 600 }}>Development Mode</p>
              <p className="text-warning-dark" style={{ fontSize: '12px', lineHeight: '16px' }}>
                This is a mock authentication interface. Real Supabase Auth will be implemented in production.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}