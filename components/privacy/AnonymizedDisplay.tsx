'use client';

import React from 'react';
import { AnonymizedCaregiver } from '@/lib/types/privacy';
import { maskIdentifier } from '@/utils/pseudonym';

interface AnonymizedUserCardProps {
  caregiver: AnonymizedCaregiver;
  showRiskScore?: boolean;
  compact?: boolean;
}

export function AnonymizedUserCard({ 
  caregiver, 
  showRiskScore = false, 
  compact = false 
}: AnonymizedUserCardProps) {
  const getRiskScoreColor = (score?: number) => {
    if (!score) return 'text-gray-400';
    if (score >= 80) return 'text-red-600';
    if (score >= 50) return 'text-yellow-600';
    return 'text-green-600';
  };

  const getRiskScoreBg = (score?: number) => {
    if (!score) return 'bg-gray-100';
    if (score >= 80) return 'bg-red-100';
    if (score >= 50) return 'bg-yellow-100';
    return 'bg-green-100';
  };

  const getEmployeeTypeIcon = (type: string) => {
    switch (type) {
      case 'PSW': return '🤝';
      case 'RN': return '👩‍⚕️';
      case 'RPN': return '👨‍⚕️';
      case 'Clinical Leader': return '👔';
      default: return '👤';
    }
  };

  if (compact) {
    return (
      <div className="flex items-center space-x-3 p-3 bg-white border border-gray-200 rounded-lg">
        <div className="flex-shrink-0">
          <span className="text-2xl">{getEmployeeTypeIcon(caregiver.employeeType)}</span>
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-sm font-medium text-gray-900">
            {maskIdentifier(caregiver.pseudonymToken, 6)}
          </div>
          <div className="text-xs text-gray-500">
            {caregiver.employeeType} • {caregiver.serviceArea}
          </div>
        </div>
        {showRiskScore && caregiver.riskScore && (
          <div className={`px-2 py-1 rounded-full text-xs font-medium ${getRiskScoreBg(caregiver.riskScore)} ${getRiskScoreColor(caregiver.riskScore)}`}>
            {caregiver.riskScore}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6">
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-4">
          <div className="flex-shrink-0">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <span className="text-2xl">{getEmployeeTypeIcon(caregiver.employeeType)}</span>
            </div>
          </div>
          
          <div className="flex-1">
            <div className="flex items-center space-x-2">
              <h3 className="text-lg font-medium text-gray-900">
                {maskIdentifier(caregiver.pseudonymToken, 8)}
              </h3>
              <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                Anonymous
              </span>
            </div>
            
            <div className="mt-1 space-y-1">
              <div className="text-sm text-gray-600">
                <span className="font-medium">Role:</span> {caregiver.employeeType}
              </div>
              <div className="text-sm text-gray-600">
                <span className="font-medium">Service Area:</span> {caregiver.serviceArea}
              </div>
              {caregiver.yearsOfService && (
                <div className="text-sm text-gray-600">
                  <span className="font-medium">Experience:</span> {caregiver.yearsOfService} years
                </div>
              )}
            </div>
          </div>
        </div>
        
        {showRiskScore && (
          <div className="text-right">
            {caregiver.riskScore ? (
              <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getRiskScoreBg(caregiver.riskScore)} ${getRiskScoreColor(caregiver.riskScore)}`}>
                Risk: {caregiver.riskScore}
              </div>
            ) : (
              <div className="text-sm text-gray-400">No risk data</div>
            )}
          </div>
        )}
      </div>
      
      <div className="mt-4 pt-4 border-t border-gray-200">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-gray-500">Check-ins:</span>
            <span className="ml-2 font-medium">{caregiver.checkInCount}</span>
          </div>
          {caregiver.clientLoad && (
            <div>
              <span className="text-gray-500">Client Load:</span>
              <span className="ml-2 font-medium">{caregiver.clientLoad}</span>
            </div>
          )}
          <div>
            <span className="text-gray-500">Status:</span>
            <span className={`ml-2 font-medium ${caregiver.isActive ? 'text-green-600' : 'text-red-600'}`}>
              {caregiver.isActive ? 'Active' : 'Inactive'}
            </span>
          </div>
          {caregiver.lastCheckInDate && (
            <div>
              <span className="text-gray-500">Last Check-in:</span>
              <span className="ml-2 font-medium">
                {new Date(caregiver.lastCheckInDate).toISOString().split('T')[0]}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

interface AnonymizedListProps {
  caregivers: AnonymizedCaregiver[];
  showRiskScores?: boolean;
  maxItems?: number;
  groupBy?: 'employeeType' | 'serviceArea' | 'riskLevel';
}

export function AnonymizedList({ 
  caregivers, 
  showRiskScores = false, 
  maxItems = 10,
  groupBy 
}: AnonymizedListProps) {
  const displayCaregivers = caregivers.slice(0, maxItems);

  const groupCaregivers = (caregivers: AnonymizedCaregiver[], groupBy?: string) => {
    if (!groupBy) return { 'All Caregivers': caregivers };

    return caregivers.reduce((groups, caregiver) => {
      let key: string;
      
      switch (groupBy) {
        case 'employeeType':
          key = caregiver.employeeType;
          break;
        case 'serviceArea':
          key = caregiver.serviceArea;
          break;
        case 'riskLevel':
          if (!caregiver.riskScore) {
            key = 'No Risk Data';
          } else if (caregiver.riskScore >= 80) {
            key = 'High Risk (80+)';
          } else if (caregiver.riskScore >= 50) {
            key = 'Medium Risk (50-79)';
          } else {
            key = 'Low Risk (<50)';
          }
          break;
        default:
          key = 'Other';
      }
      
      if (!groups[key]) {
        groups[key] = [];
      }
      groups[key].push(caregiver);
      return groups;
    }, {} as Record<string, AnonymizedCaregiver[]>);
  };

  const groupedCaregivers = groupCaregivers(displayCaregivers, groupBy);

  return (
    <div className="space-y-6">
      {Object.entries(groupedCaregivers).map(([groupName, groupCaregivers]) => (
        <div key={groupName}>
          {groupBy && (
            <h3 className="text-lg font-medium text-gray-900 mb-3 flex items-center">
              {groupName}
              <span className="ml-2 px-2 py-1 bg-gray-100 text-gray-600 text-sm rounded-full">
                {groupCaregivers.length}
              </span>
            </h3>
          )}
          
          <div className="space-y-3">
            {groupCaregivers.map((caregiver) => (
              <AnonymizedUserCard
                key={caregiver.pseudonymToken}
                caregiver={caregiver}
                showRiskScore={showRiskScores}
                compact={true}
              />
            ))}
          </div>
        </div>
      ))}
      
      {caregivers.length > maxItems && (
        <div className="text-center py-4">
          <span className="text-sm text-gray-500">
            Showing {maxItems} of {caregivers.length} caregivers
          </span>
        </div>
      )}
    </div>
  );
}

// Privacy-safe aggregate display
interface AggregateStatsProps {
  caregivers: AnonymizedCaregiver[];
  title?: string;
}

export function AggregateStats({ caregivers, title = "Team Overview" }: AggregateStatsProps) {
  const stats = React.useMemo(() => {
    const total = caregivers.length;
    const active = caregivers.filter(c => c.isActive).length;
    const withRiskData = caregivers.filter(c => c.riskScore !== undefined);
    const averageRisk = withRiskData.length > 0 
      ? Math.round(withRiskData.reduce((sum, c) => sum + (c.riskScore || 0), 0) / withRiskData.length)
      : 0;
    
    const employeeBreakdown = caregivers.reduce((acc, c) => {
      acc[c.employeeType] = (acc[c.employeeType] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return {
      total,
      active,
      activePercentage: Math.round((active / total) * 100),
      averageRisk,
      withRiskData: withRiskData.length,
      employeeBreakdown
    };
  }, [caregivers]);

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6">
      <h3 className="text-lg font-medium text-gray-900 mb-4">{title}</h3>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="text-center">
          <div className="text-2xl font-bold text-blue-600">{stats.total}</div>
          <div className="text-sm text-gray-600">Total Caregivers</div>
        </div>
        
        <div className="text-center">
          <div className="text-2xl font-bold text-green-600">{stats.activePercentage}%</div>
          <div className="text-sm text-gray-600">Active</div>
        </div>
        
        <div className="text-center">
          <div className="text-2xl font-bold text-orange-600">{stats.averageRisk}</div>
          <div className="text-sm text-gray-600">Avg Risk Score</div>
        </div>
        
        <div className="text-center">
          <div className="text-2xl font-bold text-purple-600">{stats.withRiskData}</div>
          <div className="text-sm text-gray-600">With Risk Data</div>
        </div>
      </div>
      
      <div className="border-t border-gray-200 pt-4">
        <h4 className="font-medium text-gray-900 mb-3">Employee Distribution</h4>
        <div className="space-y-2">
          {Object.entries(stats.employeeBreakdown).map(([type, count]) => (
            <div key={type} className="flex justify-between items-center">
              <span className="text-sm text-gray-600">{type}</span>
              <span className="text-sm font-medium">{count}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}