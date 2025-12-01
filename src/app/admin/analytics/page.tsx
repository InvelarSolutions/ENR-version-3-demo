'use client';

import { useState } from 'react';

// Mock data
const overviewStats = [
  { name: 'Visiteurs', value: '12,847', change: '+12.5%', positive: true, icon: 'users' },
  { name: 'Pages vues', value: '142,437', change: '+18.2%', positive: true, icon: 'eye' },
  { name: 'Durée moyenne', value: '3m 42s', change: '+5.1%', positive: true, icon: 'clock' },
  { name: 'Taux de rebond', value: '34.2%', change: '-2.3%', positive: true, icon: 'bounce' },
];

const trafficData = [
  { day: 'Lun', visitors: 1200, pageViews: 3400 },
  { day: 'Mar', visitors: 1350, pageViews: 3800 },
  { day: 'Mer', visitors: 1100, pageViews: 3200 },
  { day: 'Jeu', visitors: 1450, pageViews: 4100 },
  { day: 'Ven', visitors: 1600, pageViews: 4500 },
  { day: 'Sam', visitors: 800, pageViews: 2200 },
  { day: 'Dim', visitors: 650, pageViews: 1800 },
];

const topPages = [
  { page: '/fr', title: 'Accueil', views: 45230, percentage: 32 },
  { page: '/fr/services/solar', title: 'Panneaux Solaires', views: 23456, percentage: 16 },
  { page: '/fr/services/heat-pump', title: 'Pompe à Chaleur', views: 18234, percentage: 13 },
  { page: '/fr/calculator', title: 'Calculateur', views: 15678, percentage: 11 },
  { page: '/fr/contact', title: 'Contact', views: 12345, percentage: 9 },
  { page: '/fr/about', title: 'À propos', views: 8765, percentage: 6 },
  { page: '/fr/services/ev-charging', title: 'Borne de Recharge', views: 7654, percentage: 5 },
  { page: '/fr/news', title: 'Actualités', views: 6543, percentage: 5 },
];

const trafficSources = [
  { source: 'Recherche Google', visitors: 7324, percentage: 57, color: 'bg-blue-500' },
  { source: 'Direct', visitors: 2954, percentage: 23, color: 'bg-primary-500' },
  { source: 'Réseaux sociaux', visitors: 1541, percentage: 12, color: 'bg-pink-500' },
  { source: 'Autres sites', visitors: 1028, percentage: 8, color: 'bg-accent-500' },
];

const deviceStats = [
  { device: 'Mobile', percentage: 58, color: 'bg-blue-500' },
  { device: 'Desktop', percentage: 35, color: 'bg-primary-500' },
  { device: 'Tablet', percentage: 7, color: 'bg-accent-500' },
];

const countries = [
  { country: 'Luxembourg', flag: '🇱🇺', visitors: 8456, percentage: 66 },
  { country: 'France', flag: '🇫🇷', visitors: 2341, percentage: 18 },
  { country: 'Belgique', flag: '🇧🇪', visitors: 1156, percentage: 9 },
  { country: 'Allemagne', flag: '🇩🇪', visitors: 642, percentage: 5 },
  { country: 'Autres', flag: '🌍', visitors: 252, percentage: 2 },
];

const IconComponent = ({ type }: { type: string }) => {
  switch (type) {
    case 'users':
      return (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      );
    case 'eye':
      return (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        </svg>
      );
    case 'clock':
      return (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      );
    case 'bounce':
      return (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      );
    default:
      return null;
  }
};

export default function AnalyticsPage() {
  const [dateRange, setDateRange] = useState('7d');

  const maxVisitors = Math.max(...trafficData.map(d => d.visitors));

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">Analytiques</h1>
          <p className="mt-1 text-sm text-neutral-500">
            Suivez les performances de votre site
          </p>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="px-3 py-2 text-sm bg-white border border-neutral-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="7d">7 derniers jours</option>
            <option value="30d">30 derniers jours</option>
            <option value="90d">90 derniers jours</option>
            <option value="1y">Cette année</option>
          </select>
          <button className="inline-flex items-center gap-2 px-4 py-2 bg-neutral-100 text-neutral-700 text-sm font-medium rounded-lg hover:bg-neutral-200 transition-colors">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Exporter
          </button>
        </div>
      </div>

      {/* Overview stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {overviewStats.map((stat) => (
          <div
            key={stat.name}
            className="bg-white rounded-xl p-6 shadow-sm border border-neutral-200"
          >
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center">
                <IconComponent type={stat.icon} />
              </div>
              <span className={`text-sm font-medium ${stat.positive ? 'text-green-600' : 'text-red-600'}`}>
                {stat.change}
              </span>
            </div>
            <div className="mt-4">
              <p className="text-2xl font-bold text-neutral-900">{stat.value}</p>
              <p className="text-sm text-neutral-500">{stat.name}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Traffic chart */}
      <div className="bg-white rounded-xl shadow-sm border border-neutral-200 p-6">
        <h2 className="text-lg font-semibold text-neutral-900 mb-6">Trafic cette semaine</h2>
        <div className="h-64 flex items-end gap-4">
          {trafficData.map((data) => (
            <div key={data.day} className="flex-1 flex flex-col items-center gap-2">
              <div className="w-full flex flex-col gap-1">
                <div
                  className="w-full bg-primary-500 rounded-t"
                  style={{ height: `${(data.visitors / maxVisitors) * 180}px` }}
                ></div>
                <div
                  className="w-full bg-primary-200 rounded-b"
                  style={{ height: `${((data.pageViews - data.visitors) / maxVisitors) * 60}px` }}
                ></div>
              </div>
              <span className="text-xs text-neutral-500">{data.day}</span>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-center gap-6 mt-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-primary-500 rounded"></div>
            <span className="text-sm text-neutral-600">Visiteurs</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-primary-200 rounded"></div>
            <span className="text-sm text-neutral-600">Pages vues</span>
          </div>
        </div>
      </div>

      {/* Three column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Traffic sources */}
        <div className="bg-white rounded-xl shadow-sm border border-neutral-200 p-6">
          <h2 className="text-lg font-semibold text-neutral-900 mb-4">Sources de trafic</h2>
          <div className="space-y-4">
            {trafficSources.map((source) => (
              <div key={source.source}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-neutral-600">{source.source}</span>
                  <span className="text-sm font-medium text-neutral-900">{source.percentage}%</span>
                </div>
                <div className="w-full bg-neutral-100 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${source.color}`}
                    style={{ width: `${source.percentage}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Devices */}
        <div className="bg-white rounded-xl shadow-sm border border-neutral-200 p-6">
          <h2 className="text-lg font-semibold text-neutral-900 mb-4">Appareils</h2>
          <div className="flex items-center justify-center mb-6">
            <div className="relative w-32 h-32">
              <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                <circle cx="50" cy="50" r="40" fill="none" stroke="#3b82f6" strokeWidth="20" strokeDasharray="145.8 251.33" />
                <circle cx="50" cy="50" r="40" fill="none" stroke="#22c55e" strokeWidth="20" strokeDasharray="87.96 251.33" strokeDashoffset="-145.8" />
                <circle cx="50" cy="50" r="40" fill="none" stroke="#f97316" strokeWidth="20" strokeDasharray="17.59 251.33" strokeDashoffset="-233.76" />
              </svg>
            </div>
          </div>
          <div className="space-y-3">
            {deviceStats.map((device) => (
              <div key={device.device} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-full ${device.color}`}></div>
                  <span className="text-sm text-neutral-600">{device.device}</span>
                </div>
                <span className="text-sm font-medium text-neutral-900">{device.percentage}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Countries */}
        <div className="bg-white rounded-xl shadow-sm border border-neutral-200 p-6">
          <h2 className="text-lg font-semibold text-neutral-900 mb-4">Pays</h2>
          <div className="space-y-3">
            {countries.map((country) => (
              <div key={country.country} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-lg">{country.flag}</span>
                  <span className="text-sm text-neutral-600">{country.country}</span>
                </div>
                <div className="text-right">
                  <span className="text-sm font-medium text-neutral-900">{country.visitors.toLocaleString()}</span>
                  <span className="text-xs text-neutral-400 ml-1">({country.percentage}%)</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top pages */}
      <div className="bg-white rounded-xl shadow-sm border border-neutral-200">
        <div className="p-6 border-b border-neutral-200">
          <h2 className="text-lg font-semibold text-neutral-900">Pages les plus visitées</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-neutral-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Page
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  URL
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Vues
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  %
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200">
              {topPages.map((page, index) => (
                <tr key={index} className="hover:bg-neutral-50">
                  <td className="px-6 py-4 text-sm font-medium text-neutral-900">
                    {page.title}
                  </td>
                  <td className="px-6 py-4 text-sm text-primary-600">
                    {page.page}
                  </td>
                  <td className="px-6 py-4 text-sm text-neutral-600 text-right">
                    {page.views.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <div className="w-16 bg-neutral-100 rounded-full h-2">
                        <div
                          className="h-2 bg-primary-500 rounded-full"
                          style={{ width: `${page.percentage}%` }}
                        ></div>
                      </div>
                      <span className="text-sm text-neutral-600 w-8">{page.percentage}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
