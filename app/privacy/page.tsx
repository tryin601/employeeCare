'use client';

import React from 'react';
import ConsentSettings from '@/components/privacy/ConsentSettings';
import { DataTransparencyDashboard } from '@/components/privacy/DataTransparencyWidget';
import PrivacyResources from '@/components/privacy/PrivacyResources';
import PrivacyRights from '@/components/privacy/PrivacyRights';
import { useConsent } from '@/lib/contexts/ConsentContext';
import { PageWrapper } from '@/components/ui/PageWrapper';

export default function PrivacyPage() {
  const { hasRequiredConsent } = useConsent();

  return (
    <PageWrapper currentPage="privacy" showBreadcrumb={true} background="neutral">
      {/* Content */}
      <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        {/* Main Privacy Settings */}
        <div className="mb-8">
          <ConsentSettings />
        </div>

        {/* Data Transparency Dashboard */}
        <div className="mb-8">
          <h2 className="text-greyscale-black mb-4" style={{ fontSize: '20px', lineHeight: '28px', fontWeight: 600 }}>Data Transparency</h2>
          <DataTransparencyDashboard />
        </div>

        {/* Privacy Resources Section */}
        <PrivacyResources />

        {/* Privacy Rights Section */}
        <PrivacyRights />
      </div>
    </PageWrapper>
  );
}