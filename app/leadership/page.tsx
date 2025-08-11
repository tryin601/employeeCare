'use client';

import React, { useState, useEffect } from 'react';
import AggregateDashboard from '@/components/privacy/AggregateDashboard';
import { AggregateStats } from '@/components/privacy/AnonymizedDisplay';
import { useConsent } from '@/lib/contexts/ConsentContext';
import { useAnalyticsGate } from '@/lib/hooks/useConsentGate';
import ConsentModal from '@/components/privacy/ConsentModal';
import { ConsentType } from '@/lib/types/privacy';
import { mockCaregivers } from '@/mock/data/generator';
import { PageWrapper } from '@/components/ui/PageWrapper';
import { Button } from '@/components/ui/Button';

export default function LeadershipPage() {
  const { hasRequiredConsent } = useConsent();
  const { canAccess, showConsentModal } = useAnalyticsGate();
  const [isConsentModalOpen, setIsConsentModalOpen] = useState(false);

  useEffect(() => {
    if (showConsentModal) {
      setIsConsentModalOpen(true);
    }
  }, [showConsentModal]);

  return (
    <PageWrapper currentPage="leadership" showBreadcrumb={true} background="neutral">

      {/* Content */}
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {/* Analytics Status Indicators */}
        <div className="mb-6 flex items-center space-x-4">
          <div className={`px-3 py-1 rounded-full text-xs font-medium ${
            hasRequiredConsent() 
              ? 'bg-success-background text-success-dark' 
              : 'bg-emergency-background text-emergency-dark'
          }`}>
            {hasRequiredConsent() ? '🛡️ Privacy Active' : '🚨 Consent Required'}
          </div>
          <div className={`px-3 py-1 rounded-full text-xs font-medium ${
            canAccess 
              ? 'bg-info-background text-info-dark' 
              : 'bg-warning-background text-warning-dark'
          }`}>
            {canAccess ? '📊 Analytics Enabled' : '⚠️ Analytics Limited'}
          </div>
        </div>

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-greyscale-black" style={{ fontSize: '24px', lineHeight: '32px', fontWeight: 600 }}>Leadership Dashboard</h1>
          <p className="mt-2 text-greyscale-700" style={{ fontSize: '16px', lineHeight: '24px' }}>
            Aggregate insights into caregiver wellness across your organization.
          </p>
        </div>

        {/* Privacy Notice for Leadership */}
        <div className="mb-8 bg-info-background border border-info-light rounded-lg p-6">
          <div className="flex items-start space-x-3">
            <span className="text-2xl">🛡️</span>
            <div>
              <h2 className="text-info-dark mb-2" style={{ fontSize: '20px', lineHeight: '28px', fontWeight: 600 }}>Privacy-First Leadership View</h2>
              <div className="text-info-dark space-y-1" style={{ fontSize: '14px', lineHeight: '20px' }}>
                <p>• All data shown is <strong>aggregated and anonymized</strong></p>
                <p>• Individual caregiver information is <strong>never displayed</strong></p>
                <p>• Only caregivers who have <strong>consented</strong> are included in metrics</p>
                <p>• Data is encrypted and complies with <strong>Canadian privacy laws</strong></p>
              </div>
            </div>
          </div>
        </div>

        {!hasRequiredConsent() ? (
          /* No Basic Consent */
          <div className="text-center py-12">
            <div className="bg-emergency-background border border-emergency-light rounded-lg p-8 max-w-md mx-auto">
              <span className="text-4xl mb-4 block">🚨</span>
              <h2 className="text-emergency-dark mb-2" style={{ fontSize: '20px', lineHeight: '28px', fontWeight: 600 }}>Basic Consent Required</h2>
              <p className="text-emergency-dark mb-4" style={{ fontSize: '16px', lineHeight: '24px' }}>
                To view any dashboard data, basic data collection consent is required for privacy compliance.
              </p>
              <Button
                onClick={() => setIsConsentModalOpen(true)}
                variant="destructive"
                size="md"
              >
                Grant Consent
              </Button>
            </div>
          </div>
        ) : !canAccess ? (
          /* Limited Access - Basic Data Only */
          <div>
            <div className="mb-6 bg-warning-background border border-warning-light rounded-lg p-4">
              <div className="flex items-center space-x-2">
                <span className="text-warning-dark">⚠️</span>
                <p className="text-warning-dark" style={{ fontSize: '14px', lineHeight: '20px' }}>
                  <strong>Limited View:</strong> Analytics consent not granted. Showing basic aggregated data only.
                  <button
                    onClick={() => setIsConsentModalOpen(true)}
                    className="ml-2 text-warning-dark underline hover:no-underline font-medium"
                  >
                    Enable Full Analytics
                  </button>
                </p>
              </div>
            </div>

            {/* Basic Stats Only */}
            <AggregateStats 
              caregivers={mockCaregivers} 
              title="Basic Team Overview"
            />
          </div>
        ) : (
          /* Full Access - Complete Dashboard */
          <div>
            <div className="mb-6 bg-success-background border border-success-light rounded-lg p-4">
              <div className="flex items-center space-x-2">
                <span className="text-success-dark">✅</span>
                <p className="text-success-dark" style={{ fontSize: '14px', lineHeight: '20px' }}>
                  <strong>Full Analytics Enabled:</strong> All privacy-safe insights available.
                </p>
              </div>
            </div>

            {/* Complete Dashboard */}
            <AggregateDashboard caregivers={mockCaregivers} />
          </div>
        )}

        {/* Privacy Footer */}
        <div className="mt-12 pt-8 border-t border-greyscale-200">
          <div className="bg-greyscale-50 rounded-lg p-6">
            <h3 className="text-greyscale-black mb-3" style={{ fontSize: '18px', lineHeight: '26px', fontWeight: 600 }}>Privacy Safeguards in Effect</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-greyscale-700" style={{ fontSize: '14px', lineHeight: '20px' }}>
              <div className="flex items-center space-x-2">
                <span className="text-success-dark">🔒</span>
                <span>End-to-end encryption</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-success-dark">👤</span>
                <span>Complete anonymization</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-success-dark">📊</span>
                <span>Aggregate data only</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-success-dark">🇨🇦</span>
                <span>PIPEDA/PHIPA compliant</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-success-dark">✅</span>
                <span>Consent-based access</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-success-dark">📋</span>
                <span>Full audit trail</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Consent Modal */}
      <ConsentModal
        isOpen={isConsentModalOpen}
        onClose={() => setIsConsentModalOpen(false)}
        requiredConsents={[ConsentType.DATA_COLLECTION, ConsentType.ANALYTICS]}
      />
    </PageWrapper>
  );
}