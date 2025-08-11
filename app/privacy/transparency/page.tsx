'use client';

import React from 'react';
import Link from 'next/link';
import { DataTransparencyDashboard } from '@/components/privacy/DataTransparencyWidget';
import { useConsent } from '@/lib/contexts/ConsentContext';
import { PageWrapper } from '@/components/ui/PageWrapper';
import { Button } from '@/components/ui/Button';

export default function TransparencyPage() {
  const { hasRequiredConsent } = useConsent();

  return (
    <PageWrapper currentPage="transparency" showBreadcrumb={true} background="neutral">

      {/* Content */}
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-greyscale-black" style={{ fontSize: '24px', lineHeight: '32px', fontWeight: 600 }}>Data Transparency Report</h1>
          <p className="mt-2 text-greyscale-700" style={{ fontSize: '16px', lineHeight: '24px' }}>
            Complete visibility into how your data is collected, used, and protected.
          </p>
        </div>

        {!hasRequiredConsent() ? (
          <div className="text-center py-12">
            <div className="bg-warning-background border border-warning-light rounded-lg p-8 max-w-md mx-auto">
              <span className="text-4xl mb-4 block">📊</span>
              <h2 className="text-warning-dark mb-2" style={{ fontSize: '20px', lineHeight: '28px', fontWeight: 600 }}>Consent Required</h2>
              <p className="text-warning-dark mb-4" style={{ fontSize: '16px', lineHeight: '24px' }}>
                To view your data transparency report, basic consent is required.
              </p>
              <Link href="/privacy">
                <Button variant="secondary" size="md">
                  Manage Privacy Settings
                </Button>
              </Link>
            </div>
          </div>
        ) : (
          <div>
            {/* Privacy Commitment */}
            <div className="bg-info-background border border-info-light rounded-lg p-6 mb-8">
              <h2 className="text-info-dark mb-3" style={{ fontSize: '20px', lineHeight: '28px', fontWeight: 600 }}>Our Privacy Commitment</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-info-dark" style={{ fontSize: '14px', lineHeight: '20px' }}>
                <div className="flex items-center space-x-2">
                  <span className="text-brand">🔒</span>
                  <span><strong>End-to-End Encryption:</strong> All data encrypted in transit and at rest</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-brand">👤</span>
                  <span><strong>Complete Anonymization:</strong> No personal identifiers stored</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-brand">🇨🇦</span>
                  <span><strong>Canadian Compliance:</strong> Fully PIPEDA/PHIPA compliant</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-brand">🚫</span>
                  <span><strong>Zero Third-Party Sharing:</strong> Your data stays with us</span>
                </div>
              </div>
            </div>

            {/* Main Transparency Dashboard */}
            <DataTransparencyDashboard />

            {/* Data Lifecycle */}
            <div className="mt-12 bg-white border border-greyscale-200 rounded-lg p-6">
              <h2 className="text-greyscale-black mb-6" style={{ fontSize: '20px', lineHeight: '28px', fontWeight: 600 }}>Your Data Lifecycle</h2>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-info-background rounded-full flex items-center justify-center">
                    <span className="text-brand font-bold text-sm">1</span>
                  </div>
                  <div>
                    <h3 className="text-greyscale-black" style={{ fontSize: '16px', lineHeight: '24px', fontWeight: 600 }}>Collection</h3>
                    <p className="text-greyscale-700" style={{ fontSize: '14px', lineHeight: '20px' }}>Data collected only with your explicit consent through wellness check-ins and platform usage.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-info-background rounded-full flex items-center justify-center">
                    <span className="text-brand font-bold text-sm">2</span>
                  </div>
                  <div>
                    <h3 className="text-greyscale-black" style={{ fontSize: '16px', lineHeight: '24px', fontWeight: 600 }}>Anonymization</h3>
                    <p className="text-greyscale-700" style={{ fontSize: '14px', lineHeight: '20px' }}>All personal identifiers immediately replaced with pseudonym tokens that cannot be reverse-engineered.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-info-background rounded-full flex items-center justify-center">
                    <span className="text-brand font-bold text-sm">3</span>
                  </div>
                  <div>
                    <h3 className="text-greyscale-black" style={{ fontSize: '16px', lineHeight: '24px', fontWeight: 600 }}>Encryption</h3>
                    <p className="text-greyscale-700" style={{ fontSize: '14px', lineHeight: '20px' }}>Data encrypted using AES-256 encryption and stored in secure, Canadian data centers.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-info-background rounded-full flex items-center justify-center">
                    <span className="text-brand font-bold text-sm">4</span>
                  </div>
                  <div>
                    <h3 className="text-greyscale-black" style={{ fontSize: '16px', lineHeight: '24px', fontWeight: 600 }}>Analysis</h3>
                    <p className="text-greyscale-700" style={{ fontSize: '14px', lineHeight: '20px' }}>Only aggregated, anonymized insights generated for wellness support and organizational trends.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-info-background rounded-full flex items-center justify-center">
                    <span className="text-brand font-bold text-sm">5</span>
                  </div>
                  <div>
                    <h3 className="text-greyscale-black" style={{ fontSize: '16px', lineHeight: '24px', fontWeight: 600 }}>Retention & Deletion</h3>
                    <p className="text-greyscale-700" style={{ fontSize: '14px', lineHeight: '20px' }}>Data retained for 365 days maximum, with secure deletion available on request at any time.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact & Rights */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white border border-greyscale-200 rounded-lg p-6">
                <h3 className="text-greyscale-black mb-3" style={{ fontSize: '16px', lineHeight: '24px', fontWeight: 600 }}>📞 Privacy Officer Contact</h3>
                <div className="text-greyscale-700 space-y-2" style={{ fontSize: '14px', lineHeight: '20px' }}>
                  <p><strong>Email:</strong> privacy@employeecare.ca</p>
                  <p><strong>Phone:</strong> 1-800-PRIVACY</p>
                  <p><strong>Response Time:</strong> 48 hours maximum</p>
                </div>
              </div>

              <div className="bg-white border border-greyscale-200 rounded-lg p-6">
                <h3 className="text-greyscale-black mb-3" style={{ fontSize: '16px', lineHeight: '24px', fontWeight: 600 }}>⚖️ Your Privacy Rights</h3>
                <div className="text-greyscale-700 space-y-1" style={{ fontSize: '14px', lineHeight: '20px' }}>
                  <p>• Access all your data</p>
                  <p>• Correct any errors</p>
                  <p>• Delete your data</p>
                  <p>• Export your data</p>
                  <p>• Restrict processing</p>
                  <p>• File a complaint</p>
                </div>
              </div>
            </div>

            {/* Last Updated */}
            <div className="mt-8 text-center text-greyscale-600" style={{ fontSize: '14px', lineHeight: '20px' }}>
              <p>This transparency report was last updated on {new Date().toISOString().split('T')[0]}</p>
              <p className="mt-1">Report generated in real-time based on your current consent settings</p>
            </div>
          </div>
        )}
      </div>
    </PageWrapper>
  );
}