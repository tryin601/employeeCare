'use client';

import React, { useMemo } from 'react';
import { AnonymizedCaregiver } from '@/lib/types/privacy';
import { 
  generateAggregateMetrics, 
  calculateRiskDistribution, 
  calculateEmployeeTypeBreakdown,
  calculateServiceAreaMetrics,
  generateMockTrendData,
  generatePrivacyAlerts
} from '@/lib/utils/aggregateCalculations';

interface AggregateDashboardProps {
  caregivers: AnonymizedCaregiver[];
  className?: string;
}

export default function AggregateDashboard({ caregivers, className = '' }: AggregateDashboardProps) {
  const metrics = useMemo(() => generateAggregateMetrics(caregivers), [caregivers]);
  const riskDistribution = useMemo(() => calculateRiskDistribution(caregivers), [caregivers]);
  const employeeBreakdown = useMemo(() => calculateEmployeeTypeBreakdown(caregivers), [caregivers]);
  const serviceAreaMetrics = useMemo(() => calculateServiceAreaMetrics(caregivers), [caregivers]);
  const trendData = useMemo(() => generateMockTrendData(7), []); // Last 7 days
  const alerts = useMemo(() => generatePrivacyAlerts(caregivers), [caregivers]);

  const getRiskColor = (level: 'low' | 'medium' | 'high') => {
    switch (level) {
      case 'low': return 'text-green-600 bg-green-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'high': return 'text-red-600 bg-red-100';
    }
  };

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Privacy Notice */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-center space-x-2">
          <span className="text-blue-600">🛡️</span>
          <p className="text-blue-800 text-sm">
            This dashboard shows only aggregated, anonymized data. No individual caregiver information is displayed.
          </p>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600">{metrics.totalCaregivers}</div>
            <div className="text-sm text-gray-600 mt-1">Total Caregivers</div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-orange-600">{metrics.averageRiskScore}</div>
            <div className="text-sm text-gray-600 mt-1">Average Risk Score</div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600">{metrics.participationRate}%</div>
            <div className="text-sm text-gray-600 mt-1">Participation Rate</div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-red-600">{metrics.highRiskCount}</div>
            <div className="text-sm text-gray-600 mt-1">High Risk</div>
          </div>
        </div>
      </div>

      {/* Risk Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Risk Level Distribution</h3>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-sm text-gray-700">Low Risk (0-49)</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm font-medium">{riskDistribution.lowRisk}</span>
                <span className="text-xs text-gray-500">
                  ({Math.round((riskDistribution.lowRisk / metrics.totalCaregivers) * 100)}%)
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <span className="text-sm text-gray-700">Medium Risk (50-79)</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm font-medium">{riskDistribution.mediumRisk}</span>
                <span className="text-xs text-gray-500">
                  ({Math.round((riskDistribution.mediumRisk / metrics.totalCaregivers) * 100)}%)
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <span className="text-sm text-gray-700">High Risk (80+)</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm font-medium">{riskDistribution.highRisk}</span>
                <span className="text-xs text-gray-500">
                  ({Math.round((riskDistribution.highRisk / metrics.totalCaregivers) * 100)}%)
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
                <span className="text-sm text-gray-700">No Data</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm font-medium">{riskDistribution.noData}</span>
                <span className="text-xs text-gray-500">
                  ({Math.round((riskDistribution.noData / metrics.totalCaregivers) * 100)}%)
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Employee Type Breakdown */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Employee Type Distribution</h3>
          
          <div className="space-y-3">
            {Object.entries(employeeBreakdown).map(([type, count]) => (
              <div key={type} className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="text-lg">
                    {type === 'PSW' ? '🤝' : 
                     type === 'RN' ? '👩‍⚕️' : 
                     type === 'RPN' ? '👨‍⚕️' : '👔'}
                  </span>
                  <span className="text-sm text-gray-700">{type}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-medium">{count}</span>
                  <span className="text-xs text-gray-500">
                    ({Math.round((count / metrics.totalCaregivers) * 100)}%)
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Service Area Metrics */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Service Area Performance</h3>
        
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-2 text-sm font-medium text-gray-700">Service Area</th>
                <th className="text-center py-2 text-sm font-medium text-gray-700">Caregivers</th>
                <th className="text-center py-2 text-sm font-medium text-gray-700">Avg Risk</th>
                <th className="text-center py-2 text-sm font-medium text-gray-700">Participation</th>
                <th className="text-center py-2 text-sm font-medium text-gray-700">High Risk</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(serviceAreaMetrics).map(([area, areaMetrics]) => (
                <tr key={area} className="border-b border-gray-100">
                  <td className="py-3 text-sm font-medium text-gray-900">{area}</td>
                  <td className="py-3 text-sm text-center">{areaMetrics.totalCaregivers}</td>
                  <td className="py-3 text-sm text-center">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      areaMetrics.averageRiskScore >= 80 ? 'bg-red-100 text-red-800' :
                      areaMetrics.averageRiskScore >= 50 ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {areaMetrics.averageRiskScore}
                    </span>
                  </td>
                  <td className="py-3 text-sm text-center">{areaMetrics.participationRate}%</td>
                  <td className="py-3 text-sm text-center">
                    <span className="text-red-600 font-medium">{areaMetrics.highRiskCount}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 7-Day Trend */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">7-Day Trend (Mock Data)</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-7 gap-2">
          {trendData.map((day, index) => (
            <div key={index} className="text-center p-3 bg-gray-50 rounded">
              <div className="text-xs text-gray-600 mb-1">
                {new Date(day.date).toISOString().split('T')[0].split('-')[2]}
              </div>
              <div className="text-sm font-medium text-gray-900 mb-1">
                Risk: {day.averageRiskScore}
              </div>
              <div className="text-xs text-gray-600">
                Part: {day.participationRate}%
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Privacy Alerts */}
      {alerts.length > 0 && (
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Privacy-Safe Alerts</h3>
          
          <div className="space-y-3">
            {alerts.map((alert) => (
              <div
                key={alert.id}
                className={`p-4 rounded-lg border ${
                  alert.level === 'critical' ? 'bg-red-50 border-red-200' :
                  alert.level === 'warning' ? 'bg-yellow-50 border-yellow-200' :
                  'bg-blue-50 border-blue-200'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className={`font-medium ${
                      alert.level === 'critical' ? 'text-red-900' :
                      alert.level === 'warning' ? 'text-yellow-900' :
                      'text-blue-900'
                    }`}>
                      {alert.title}
                    </h4>
                    <p className={`text-sm mt-1 ${
                      alert.level === 'critical' ? 'text-red-700' :
                      alert.level === 'warning' ? 'text-yellow-700' :
                      'text-blue-700'
                    }`}>
                      {alert.description}
                    </p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    alert.level === 'critical' ? 'bg-red-100 text-red-800' :
                    alert.level === 'warning' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-blue-100 text-blue-800'
                  }`}>
                    {alert.level.toUpperCase()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Data Freshness */}
      <div className="text-center text-sm text-gray-500">
        <p>Data last updated: {new Date(metrics.lastUpdated).toISOString().replace('T', ' ').split('.')[0]}</p>
        <p className="mt-1">All data is aggregated and anonymized for privacy protection</p>
      </div>
    </div>
  );
}