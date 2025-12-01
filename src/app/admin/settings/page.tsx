'use client';

import { useState } from 'react';

const tabs = [
  { id: 'profile', label: 'Profil' },
  { id: 'site', label: 'Site web' },
  { id: 'team', label: 'Équipe' },
  { id: 'notifications', label: 'Notifications' },
];

const teamMembers = [
  { id: 1, name: 'ENR Christian', email: 'admin@enrlux.lu', role: 'Admin', avatar: 'EC' },
  { id: 2, name: 'Marie Dupont', email: 'marie@enrlux.lu', role: 'Éditeur', avatar: 'MD' },
  { id: 3, name: 'Pierre Martin', email: 'pierre@enrlux.lu', role: 'Viewer', avatar: 'PM' },
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('profile');

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-bold text-neutral-900">Paramètres</h1>
        <p className="mt-1 text-sm text-neutral-500">
          Gérez les paramètres de votre compte et du site
        </p>
      </div>

      {/* Tabs */}
      <div className="border-b border-neutral-200">
        <nav className="flex gap-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-primary-600 text-primary-600'
                  : 'border-transparent text-neutral-500 hover:text-neutral-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Profile tab */}
      {activeTab === 'profile' && (
        <div className="bg-white rounded-xl shadow-sm border border-neutral-200 p-6">
          <h2 className="text-lg font-semibold text-neutral-900 mb-6">Informations du profil</h2>

          <div className="flex items-center gap-6 mb-8">
            <div className="w-20 h-20 bg-primary-600 rounded-full flex items-center justify-center">
              <span className="text-2xl font-bold text-white">EC</span>
            </div>
            <div>
              <button className="px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 transition-colors">
                Changer la photo
              </button>
              <p className="mt-2 text-xs text-neutral-500">JPG, PNG. Max 2MB.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2">Nom complet</label>
              <input
                type="text"
                defaultValue="ENR Christian"
                className="w-full px-4 py-2 text-sm bg-neutral-50 border border-neutral-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2">Email</label>
              <input
                type="email"
                defaultValue="admin@enrlux.lu"
                className="w-full px-4 py-2 text-sm bg-neutral-50 border border-neutral-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2">Téléphone</label>
              <input
                type="tel"
                defaultValue="+352 123 456 789"
                className="w-full px-4 py-2 text-sm bg-neutral-50 border border-neutral-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2">Rôle</label>
              <input
                type="text"
                defaultValue="Administrateur"
                disabled
                className="w-full px-4 py-2 text-sm bg-neutral-100 border border-neutral-200 rounded-lg text-neutral-500"
              />
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-neutral-200">
            <h3 className="text-sm font-medium text-neutral-700 mb-4">Changer le mot de passe</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs text-neutral-500 mb-1">Mot de passe actuel</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full px-4 py-2 text-sm bg-neutral-50 border border-neutral-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-xs text-neutral-500 mb-1">Nouveau mot de passe</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full px-4 py-2 text-sm bg-neutral-50 border border-neutral-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-xs text-neutral-500 mb-1">Confirmer</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full px-4 py-2 text-sm bg-neutral-50 border border-neutral-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>

          <div className="mt-6 flex justify-end">
            <button className="px-6 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 transition-colors">
              Enregistrer les modifications
            </button>
          </div>
        </div>
      )}

      {/* Site tab */}
      {activeTab === 'site' && (
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-neutral-200 p-6">
            <h2 className="text-lg font-semibold text-neutral-900 mb-6">Informations du site</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">Nom du site</label>
                <input
                  type="text"
                  defaultValue="ENR LUX"
                  className="w-full px-4 py-2 text-sm bg-neutral-50 border border-neutral-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">URL du site</label>
                <input
                  type="url"
                  defaultValue="https://www.enrlux.lu"
                  className="w-full px-4 py-2 text-sm bg-neutral-50 border border-neutral-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-neutral-700 mb-2">Description SEO</label>
                <textarea
                  rows={3}
                  defaultValue="ENR LUX - Votre partenaire pour les énergies renouvelables au Luxembourg. Panneaux solaires, pompes à chaleur, bornes de recharge."
                  className="w-full px-4 py-2 text-sm bg-neutral-50 border border-neutral-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-neutral-200 p-6">
            <h2 className="text-lg font-semibold text-neutral-900 mb-6">Coordonnées</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">Téléphone principal</label>
                <input
                  type="tel"
                  defaultValue="+352 123 456 789"
                  className="w-full px-4 py-2 text-sm bg-neutral-50 border border-neutral-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">Email de contact</label>
                <input
                  type="email"
                  defaultValue="contact@enrlux.lu"
                  className="w-full px-4 py-2 text-sm bg-neutral-50 border border-neutral-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-neutral-700 mb-2">Adresse</label>
                <input
                  type="text"
                  defaultValue="123 Rue de l'Énergie, L-1234 Luxembourg"
                  className="w-full px-4 py-2 text-sm bg-neutral-50 border border-neutral-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button className="px-6 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 transition-colors">
                Enregistrer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Team tab */}
      {activeTab === 'team' && (
        <div className="bg-white rounded-xl shadow-sm border border-neutral-200">
          <div className="p-6 border-b border-neutral-200 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-neutral-900">Membres de l&apos;équipe</h2>
            <button className="inline-flex items-center gap-2 px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Inviter
            </button>
          </div>
          <div className="divide-y divide-neutral-200">
            {teamMembers.map((member) => (
              <div key={member.id} className="p-6 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center font-medium">
                    {member.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-neutral-900">{member.name}</p>
                    <p className="text-sm text-neutral-500">{member.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    member.role === 'Admin' ? 'bg-purple-100 text-purple-700' :
                    member.role === 'Éditeur' ? 'bg-blue-100 text-blue-700' :
                    'bg-neutral-100 text-neutral-600'
                  }`}>
                    {member.role}
                  </span>
                  <button className="p-2 text-neutral-400 hover:text-neutral-600 rounded-lg hover:bg-neutral-100">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Notifications tab */}
      {activeTab === 'notifications' && (
        <div className="bg-white rounded-xl shadow-sm border border-neutral-200 p-6">
          <h2 className="text-lg font-semibold text-neutral-900 mb-6">Préférences de notifications</h2>

          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-neutral-900">Nouveaux messages</p>
                <p className="text-sm text-neutral-500">Recevoir une notification pour chaque nouveau message</p>
              </div>
              <button className="relative w-12 h-6 bg-primary-600 rounded-full transition-colors">
                <span className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full transition-transform"></span>
              </button>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-neutral-900">Résumé hebdomadaire</p>
                <p className="text-sm text-neutral-500">Recevoir un résumé des performances chaque semaine</p>
              </div>
              <button className="relative w-12 h-6 bg-primary-600 rounded-full transition-colors">
                <span className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full transition-transform"></span>
              </button>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-neutral-900">Alertes SEO</p>
                <p className="text-sm text-neutral-500">Être notifié des changements de positionnement</p>
              </div>
              <button className="relative w-12 h-6 bg-neutral-200 rounded-full transition-colors">
                <span className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform"></span>
              </button>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-neutral-900">Mises à jour système</p>
                <p className="text-sm text-neutral-500">Notifications sur les nouvelles fonctionnalités</p>
              </div>
              <button className="relative w-12 h-6 bg-primary-600 rounded-full transition-colors">
                <span className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full transition-transform"></span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
