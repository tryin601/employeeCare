'use client';

import React from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader } from '@/components/ui/Card';

interface ResourceItem {
  title: string;
  description: string;
  icon: string;
  link?: string;
  external?: boolean;
}

const resources: ResourceItem[] = [
  {
    title: 'Privacy Policy',
    description: 'Read our comprehensive privacy policy that explains how we collect, use, and protect your data.',
    icon: '📋',
    link: '/privacy/policy'
  },
  {
    title: 'Data Transparency Report',
    description: 'View detailed reports on how your data is processed, stored, and protected within our platform.',
    icon: '📊',
    link: '/privacy/transparency'
  },
  {
    title: 'Security Practices',
    description: 'Learn about our industry-leading security measures including encryption, access controls, and monitoring.',
    icon: '🔒',
    link: '/privacy/security'
  },
  {
    title: 'PIPEDA/PHIPA Compliance',
    description: 'Understand how we comply with Canadian privacy laws to protect your health information.',
    icon: '🇨🇦',
    link: '/privacy/compliance'
  },
  {
    title: 'Data Handling FAQ',
    description: 'Common questions about how we handle, store, and protect your personal wellness data.',
    icon: '❓',
    link: '/privacy/faq'
  },
  {
    title: 'Third-Party Data Sharing',
    description: 'We never share your personal data with third parties. Learn more about our strict no-sharing policy.',
    icon: '🚫',
    link: '/privacy/sharing'
  },
  {
    title: 'Privacy Officer Contact',
    description: 'Have privacy concerns? Contact our dedicated Privacy Officer for assistance and support.',
    icon: '📞',
    link: '/privacy/contact'
  },
  {
    title: 'Educational Resources',
    description: 'Access guides and resources to better understand your privacy rights and digital wellness.',
    icon: '📚',
    link: '/privacy/education'
  }
];

export default function PrivacyResources() {
  return (
    <div className="mt-12">
      <h2 className="text-greyscale-black mb-6" style={{ fontSize: '24px', lineHeight: '32px', fontWeight: 600 }}>
        Privacy Resources
      </h2>
      <p className="text-greyscale-700 mb-8" style={{ fontSize: '16px', lineHeight: '24px' }}>
        Access comprehensive information about how we protect your privacy and maintain the security of your data.
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {resources.map((resource, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow duration-200">
            <CardHeader className="pb-3">
              <div className="flex items-start space-x-3">
                <span className="text-2xl">{resource.icon}</span>
                <h3 className="text-greyscale-black flex-1" style={{ fontSize: '16px', lineHeight: '24px', fontWeight: 600 }}>
                  {resource.title}
                </h3>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-greyscale-600 mb-4" style={{ fontSize: '14px', lineHeight: '20px' }}>
                {resource.description}
              </p>
              {resource.link && (
                <Link 
                  href={resource.link}
                  className="text-primary-600 hover:text-primary-700 font-medium inline-flex items-center"
                  style={{ fontSize: '14px' }}
                  target={resource.external ? '_blank' : undefined}
                  rel={resource.external ? 'noopener noreferrer' : undefined}
                >
                  Learn more
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Trust Indicators */}
      <div className="mt-8 bg-info-background border border-info-light rounded-lg p-6">
        <div className="flex flex-wrap items-center justify-center gap-6 text-info-dark" style={{ fontSize: '14px', lineHeight: '20px' }}>
          <div className="flex items-center space-x-2">
            <span>🔒</span>
            <span>256-bit Encryption</span>
          </div>
          <div className="flex items-center space-x-2">
            <span>🛡️</span>
            <span>ISO 27001 Certified</span>
          </div>
          <div className="flex items-center space-x-2">
            <span>✅</span>
            <span>Annual Security Audits</span>
          </div>
          <div className="flex items-center space-x-2">
            <span>🚫</span>
            <span>Zero Third-Party Sharing</span>
          </div>
        </div>
      </div>
    </div>
  );
}