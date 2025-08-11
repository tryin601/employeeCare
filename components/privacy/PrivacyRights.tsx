'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader } from '@/components/ui/Card';

interface PrivacyRight {
  title: string;
  description: string;
  icon: string;
  howTo: string[];
  timeframe: string;
}

const privacyRights: PrivacyRight[] = [
  {
    title: 'Right to Access',
    description: 'Request a copy of all personal data we hold about you.',
    icon: '👁️',
    howTo: [
      'Submit a request through your privacy settings',
      'Verify your identity for security',
      'Receive your data in a portable format'
    ],
    timeframe: 'Within 30 days'
  },
  {
    title: 'Right to Correction',
    description: 'Request corrections to any inaccurate or incomplete personal data.',
    icon: '✏️',
    howTo: [
      'Identify the information to be corrected',
      'Submit correction request with supporting details',
      'We\'ll update and confirm the changes'
    ],
    timeframe: 'Within 30 days'
  },
  {
    title: 'Right to Deletion',
    description: 'Request deletion of your personal data (right to be forgotten).',
    icon: '🗑️',
    howTo: [
      'Submit deletion request in privacy settings',
      'Confirm your intention to permanently delete',
      'Data will be removed from all systems'
    ],
    timeframe: 'Within 30 days'
  },
  {
    title: 'Right to Data Portability',
    description: 'Receive your data in a structured, machine-readable format.',
    icon: '📦',
    howTo: [
      'Request data export in settings',
      'Choose your preferred format (JSON/CSV)',
      'Download your complete data package'
    ],
    timeframe: 'Within 30 days'
  },
  {
    title: 'Right to Withdraw Consent',
    description: 'Withdraw consent for data processing at any time.',
    icon: '🚪',
    howTo: [
      'Access consent settings',
      'Toggle off specific consent types',
      'Changes take effect immediately'
    ],
    timeframe: 'Immediate'
  },
  {
    title: 'Right to Lodge a Complaint',
    description: 'File a complaint with supervisory authorities if unsatisfied.',
    icon: '⚖️',
    howTo: [
      'Contact our Privacy Officer first',
      'If unresolved, contact the Privacy Commissioner',
      'We\'ll cooperate fully with any investigation'
    ],
    timeframe: 'Varies'
  }
];

export default function PrivacyRights() {
  const [expandedRight, setExpandedRight] = useState<number | null>(null);

  const toggleExpanded = (index: number) => {
    setExpandedRight(expandedRight === index ? null : index);
  };

  return (
    <div className="mt-12 pb-12">
      <h2 className="text-greyscale-black mb-6" style={{ fontSize: '24px', lineHeight: '32px', fontWeight: 600 }}>
        Your Privacy Rights
      </h2>
      <p className="text-greyscale-700 mb-8" style={{ fontSize: '16px', lineHeight: '24px' }}>
        Under Canadian privacy laws (PIPEDA and PHIPA), you have comprehensive rights regarding your personal data. 
        We are committed to respecting and facilitating the exercise of these rights.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {privacyRights.map((right, index) => (
          <Card key={index} className="hover:shadow-lg transition-all duration-200">
            <CardHeader className="pb-3">
              <div className="flex items-start space-x-3">
                <span className="text-3xl">{right.icon}</span>
                <div className="flex-1">
                  <h3 className="text-greyscale-black mb-1" style={{ fontSize: '18px', lineHeight: '26px', fontWeight: 600 }}>
                    {right.title}
                  </h3>
                  <span className="text-primary-600 text-sm font-medium">
                    {right.timeframe}
                  </span>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-greyscale-600 mb-4" style={{ fontSize: '14px', lineHeight: '20px' }}>
                {right.description}
              </p>
              
              <button
                onClick={() => toggleExpanded(index)}
                className="text-primary-600 hover:text-primary-700 font-medium text-sm flex items-center"
              >
                {expandedRight === index ? 'Hide' : 'Show'} how to exercise this right
                <svg 
                  className={`w-4 h-4 ml-1 transform transition-transform ${expandedRight === index ? 'rotate-180' : ''}`} 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {expandedRight === index && (
                <div className="mt-4 pt-4 border-t border-greyscale-200">
                  <p className="text-greyscale-700 font-medium mb-2" style={{ fontSize: '14px' }}>
                    How to exercise this right:
                  </p>
                  <ol className="space-y-2">
                    {right.howTo.map((step, stepIndex) => (
                      <li key={stepIndex} className="flex" style={{ fontSize: '13px', lineHeight: '18px' }}>
                        <span className="text-primary-600 font-medium mr-2">{stepIndex + 1}.</span>
                        <span className="text-greyscale-600">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Call to Action */}
      <div className="mt-10 bg-primary-50 border border-primary-200 rounded-lg p-8 text-center">
        <h3 className="text-greyscale-black mb-3" style={{ fontSize: '20px', lineHeight: '28px', fontWeight: 600 }}>
          Ready to Exercise Your Privacy Rights?
        </h3>
        <p className="text-greyscale-700 mb-6 max-w-2xl mx-auto" style={{ fontSize: '16px', lineHeight: '24px' }}>
          We make it easy to manage your privacy. Access your privacy settings to exercise any of these rights, 
          or contact our Privacy Officer for assistance.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button variant="primary" size="lg">
            Go to Privacy Settings
          </Button>
          <Button variant="secondary" size="lg">
            Contact Privacy Officer
          </Button>
        </div>
      </div>

      {/* Legal Notice */}
      <div className="mt-8 text-center text-greyscale-600" style={{ fontSize: '12px', lineHeight: '16px' }}>
        <p>
          These rights are guaranteed under the Personal Information Protection and Electronic Documents Act (PIPEDA) 
          and the Personal Health Information Protection Act (PHIPA) of Ontario. 
          For more information, visit the Office of the Privacy Commissioner of Canada.
        </p>
      </div>
    </div>
  );
}