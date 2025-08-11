'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useConsent } from '@/lib/contexts/ConsentContext';
import { useDataCollectionGate } from '@/lib/hooks/useConsentGate';
import PrivacyBanner from '@/components/privacy/PrivacyBanner';
import ConsentModal from '@/components/privacy/ConsentModal';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { PageWrapper } from '@/components/ui/PageWrapper';
import { ConsentType } from '@/lib/types/privacy';

export default function Home() {
  const { hasRequiredConsent } = useConsent();
  const { showConsentModal } = useDataCollectionGate();
  const [isConsentModalOpen, setIsConsentModalOpen] = useState(false);

  useEffect(() => {
    if (showConsentModal) {
      setIsConsentModalOpen(true);
    }
  }, [showConsentModal]);

  return (
    <PageWrapper currentPage="home" background="branded">
      {/* Privacy Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <PrivacyBanner />
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {!hasRequiredConsent() ? (
          // Welcome + Consent Flow
          <div className="text-center max-w-4xl mx-auto">
            <div className="mb-8">
              <h1 className="text-heading mb-4" style={{ fontSize: '24px', lineHeight: '32px', fontWeight: 600 }}>
                Welcome to EmployeeCare
              </h1>
              <p className="mb-8" style={{ fontSize: '16px', lineHeight: '24px', color: 'var(--text-colour)' }}>
                A privacy-first wellness platform designed specifically for Canadian home health caregivers
              </p>
            </div>

            {/* Privacy-First Features */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              <Card>
                <CardContent>
                  <div className="text-3xl mb-4">🛡️</div>
                  <h3 className="text-heading mb-2" style={{ fontSize: '18px', lineHeight: '26px', fontWeight: 600 }}>Privacy First</h3>
                  <p style={{ fontSize: '14px', lineHeight: '20px', color: 'var(--text-colour)' }}>Your data is anonymized, encrypted, and never shared without your explicit consent.</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent>
                  <div className="text-3xl mb-4">🏥</div>
                  <h3 className="text-heading mb-2" style={{ fontSize: '18px', lineHeight: '26px', fontWeight: 600 }}>Home Health Focused</h3>
                  <p style={{ fontSize: '14px', lineHeight: '20px', color: 'var(--text-colour)' }}>Built for PSWs, RNs, RPNs, and Clinical Leaders in Canadian home care.</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent>
                  <div className="text-3xl mb-4">🇨🇦</div>
                  <h3 className="text-heading mb-2" style={{ fontSize: '18px', lineHeight: '26px', fontWeight: 600 }}>Canadian Compliant</h3>
                  <p style={{ fontSize: '14px', lineHeight: '20px', color: 'var(--text-colour)' }}>Fully compliant with PIPEDA and PHIPA privacy regulations.</p>
                </CardContent>
              </Card>
            </div>

            {/* Call to Action */}
            <div className="bg-info-background rounded-xl p-8 border border-info-light">
              <h2 className="text-primary mb-4" style={{ fontSize: '20px', lineHeight: '28px', fontWeight: 600 }}>Get Started Safely</h2>
              <p className="mb-6" style={{ fontSize: '16px', lineHeight: '24px', color: 'var(--text-colour)' }}>
                To ensure your privacy and safety, we need your consent before you can access the platform.
                You have full control over what data you share and can change your mind at any time.
              </p>
              <Button
                onClick={() => setIsConsentModalOpen(true)}
                variant="primary"
                size="lg"
              >
                Review Privacy & Get Started
              </Button>
            </div>
          </div>
        ) : (
          // Main Dashboard for Consented Users
          <div>
            <div className="text-center max-w-4xl mx-auto mb-12">
              <h1 className="text-heading mb-4" style={{ fontSize: '24px', lineHeight: '32px', fontWeight: 600 }}>
                Your Wellness Dashboard
              </h1>
              <p style={{ fontSize: '16px', lineHeight: '24px', color: 'var(--text-colour)' }}>
                Welcome back! Your privacy is protected and your data is secure.
              </p>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              <Card className="hover:shadow-md transition-shadow bg-greyscale-100 border-greyscale-300">
                <CardContent>
                  <div className="text-2xl mb-3">📊</div>
                  <h3 className="text-heading mb-2" style={{ fontSize: '16px', lineHeight: '24px', fontWeight: 600 }}>Daily Check-in</h3>
                  <p className="mb-4" style={{ fontSize: '14px', lineHeight: '20px', color: 'var(--text-colour)' }}>Share how you&apos;re feeling today</p>
                  <Button variant="ghost" size="sm">
                    Start Check-in →
                  </Button>
                </CardContent>
              </Card>

              <Card className="hover:shadow-md transition-shadow bg-greyscale-100 border-greyscale-300">
                <CardContent>
                  <div className="text-2xl mb-3">💬</div>
                  <h3 className="text-heading mb-2" style={{ fontSize: '16px', lineHeight: '24px', fontWeight: 600 }}>Peer Forum</h3>
                  <p className="mb-4" style={{ fontSize: '14px', lineHeight: '20px', color: 'var(--text-colour)' }}>Connect anonymously with peers</p>
                  <Button variant="ghost" size="sm">
                    Visit Forum →
                  </Button>
                </CardContent>
              </Card>

              <Card className="hover:shadow-md transition-shadow bg-greyscale-100 border-greyscale-300">
                <CardContent>
                  <div className="text-2xl mb-3">🩺</div>
                  <h3 className="text-heading mb-2" style={{ fontSize: '16px', lineHeight: '24px', fontWeight: 600 }}>Book Support</h3>
                  <p className="mb-4" style={{ fontSize: '14px', lineHeight: '20px', color: 'var(--text-colour)' }}>Anonymous therapy sessions</p>
                  <Button variant="ghost" size="sm">
                    Book Session →
                  </Button>
                </CardContent>
              </Card>

              <Card className="hover:shadow-md transition-shadow bg-greyscale-100 border-greyscale-300">
                <CardContent>
                  <div className="text-2xl mb-3">📚</div>
                  <h3 className="text-heading mb-2" style={{ fontSize: '16px', lineHeight: '24px', fontWeight: 600 }}>Learning</h3>
                  <p className="mb-4" style={{ fontSize: '14px', lineHeight: '20px', color: 'var(--text-colour)' }}>Wellness resources & modules</p>
                  <Button variant="ghost" size="sm">
                    Start Learning →
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Privacy Status */}
            <div className="bg-success-background rounded-xl p-6 border border-success-light">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-primary mb-2" style={{ fontSize: '18px', lineHeight: '26px', fontWeight: 600 }}>🛡️ Your Privacy is Protected</h3>
                  <p style={{ fontSize: '14px', lineHeight: '20px', color: 'var(--text-colour)' }}>
                    All your data is anonymized and encrypted. You can view and manage your privacy settings at any time.
                  </p>
                </div>
                <Link href="/privacy">
                  <Button 
                    variant="primary" 
                    size="sm"
                    style={{ backgroundColor: 'var(--primary-colour)' }}
                    className="whitespace-nowrap"
                  >
                    Privacy Settings
                  </Button>
                </Link>
              </div>
            </div>

            {/* Mock Implementation Notice */}
            <div className="mt-8 bg-warning-background rounded-xl p-6 border border-warning-light">
              <div className="flex items-start space-x-3">
                <span className="text-warning text-xl">🚧</span>
                <div>
                  <h3 className="text-warning-dark mb-2" style={{ fontSize: '18px', lineHeight: '26px', fontWeight: 600 }}>Development Notice</h3>
                  <p className="text-warning-dark" style={{ fontSize: '14px', lineHeight: '20px' }}>
                    This is Epic P0-1 implementation with mock data. The check-in, forum, booking, and learning 
                    features shown above will be implemented in subsequent epics (P1 and P2).
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Consent Modal */}
      <ConsentModal
        isOpen={isConsentModalOpen}
        onClose={() => setIsConsentModalOpen(false)}
        requiredConsents={[ConsentType.DATA_COLLECTION]}
      />
    </PageWrapper>
  );
}