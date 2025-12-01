'use client';

import { useState } from 'react';

const leads = [
  { id: 612, name: 'Jean Dupont', email: 'jean.dupont@email.lu', phone: '+352 621 123 456', date: '01/12/2025', type: 'Contact / Devis / Rendez-vous', service: 'Panneaux Solaires', status: 'new', message: 'Je souhaite obtenir un devis pour l\'installation de panneaux solaires sur ma maison.' },
  { id: 611, name: 'Marie Weber', email: 'marie.weber@email.lu', phone: '+352 621 234 567', date: '24/11/2025', type: 'Contact / Devis / Rendez-vous', service: 'Pompe à Chaleur', status: 'contacted', message: 'Intéressée par une pompe à chaleur pour remplacer ma chaudière au fioul.' },
  { id: 610, name: 'Pierre Schmit', email: 'p.schmit@company.lu', phone: '+352 621 345 678', date: '24/11/2025', type: 'Contact / Devis / Rendez-vous', service: 'Installation Complète', status: 'qualified', message: 'Projet de rénovation énergétique complète pour mon entreprise.' },
  { id: 609, name: 'Sophie Muller', email: 'sophie.m@email.lu', phone: '+352 621 456 789', date: '23/11/2025', type: 'Contact / Devis / Rendez-vous', service: 'Carport Solaire', status: 'new', message: 'Je voudrais un carport solaire pour 2 voitures.' },
  { id: 608, name: 'Thomas Klein', email: 'thomas.klein@email.lu', phone: '+352 621 567 890', date: '23/11/2025', type: 'Contact / Devis / Rendez-vous', service: 'Borne de Recharge', status: 'converted', message: 'Installation de borne de recharge pour véhicule électrique.' },
  { id: 607, name: 'Laura Hoffmann', email: 'laura.h@email.lu', phone: '+352 621 678 901', date: '21/11/2025', type: 'Contact / Devis / Rendez-vous', service: 'Panneaux Solaires', status: 'contacted', message: 'Devis pour panneaux solaires - maison 150m²' },
  { id: 606, name: 'Marc Becker', email: 'marc.becker@email.lu', phone: '+352 621 789 012', date: '20/11/2025', type: 'Contact / Devis / Rendez-vous', service: 'Pompe à Chaleur', status: 'qualified', message: 'Remplacement chaudière gaz par pompe à chaleur air-eau.' },
  { id: 605, name: 'Anne Fischer', email: 'a.fischer@email.lu', phone: '+352 621 890 123', date: '19/11/2025', type: 'Contact / Devis / Rendez-vous', service: 'Isolation', status: 'new', message: 'Demande d\'information sur l\'isolation des combles.' },
  { id: 604, name: 'Nicolas Meyer', email: 'n.meyer@email.lu', phone: '+352 621 901 234', date: '19/11/2025', type: 'Contact / Devis / Rendez-vous', service: 'Panneaux Solaires', status: 'closed', message: 'Projet annulé - déménagement prévu.' },
  { id: 603, name: 'Christine Wagner', email: 'c.wagner@email.lu', phone: '+352 621 012 345', date: '17/11/2025', type: 'Contact / Devis / Rendez-vous', service: 'Installation Complète', status: 'converted', message: 'Installation panneaux + pompe à chaleur terminée.' },
];

const statusFilters = [
  { key: 'all', label: 'Tous', count: 611 },
  { key: 'new', label: 'Nouveaux', count: 45 },
  { key: 'contacted', label: 'Contactés', count: 123 },
  { key: 'qualified', label: 'Qualifiés', count: 89 },
  { key: 'converted', label: 'Convertis', count: 312 },
  { key: 'closed', label: 'Fermés', count: 42 },
];

const StatusBadge = ({ status }: { status: string }) => {
  const styles: Record<string, string> = {
    new: 'bg-blue-100 text-blue-700 border-blue-200',
    contacted: 'bg-yellow-100 text-yellow-700 border-yellow-200',
    qualified: 'bg-purple-100 text-purple-700 border-purple-200',
    converted: 'bg-green-100 text-green-700 border-green-200',
    closed: 'bg-neutral-100 text-neutral-600 border-neutral-200',
  };

  const labels: Record<string, string> = {
    new: 'Nouveau',
    contacted: 'Contacté',
    qualified: 'Qualifié',
    converted: 'Converti',
    closed: 'Fermé',
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${styles[status] || styles.new}`}>
      {labels[status] || status}
    </span>
  );
};

export default function LeadsPage() {
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedLead, setSelectedLead] = useState<typeof leads[0] | null>(null);

  const filteredLeads = selectedStatus === 'all'
    ? leads
    : leads.filter((lead) => lead.status === selectedStatus);

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">Leads & Messages</h1>
          <p className="mt-1 text-sm text-neutral-500">
            Gérez vos demandes de contact et prospects
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-neutral-100 text-neutral-700 text-sm font-medium rounded-lg hover:bg-neutral-200 transition-colors">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Exporter
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {statusFilters.map((filter) => (
          <button
            key={filter.key}
            onClick={() => setSelectedStatus(filter.key)}
            className={`p-4 rounded-xl text-left transition-all ${
              selectedStatus === filter.key
                ? 'bg-primary-600 text-white shadow-lg shadow-primary-600/25'
                : 'bg-white text-neutral-600 hover:bg-neutral-50 border border-neutral-200'
            }`}
          >
            <p className={`text-2xl font-bold ${selectedStatus === filter.key ? 'text-white' : 'text-neutral-900'}`}>
              {filter.count}
            </p>
            <p className={`text-sm ${selectedStatus === filter.key ? 'text-primary-100' : 'text-neutral-500'}`}>
              {filter.label}
            </p>
          </button>
        ))}
      </div>

      {/* Main content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Leads list */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-neutral-200 overflow-hidden">
          <div className="p-4 border-b border-neutral-200">
            <div className="relative">
              <input
                type="text"
                placeholder="Rechercher un lead..."
                className="w-full pl-10 pr-4 py-2 text-sm bg-neutral-50 border border-neutral-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
              <svg
                className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>

          <div className="divide-y divide-neutral-200 max-h-[600px] overflow-y-auto">
            {filteredLeads.map((lead) => (
              <div
                key={lead.id}
                onClick={() => setSelectedLead(lead)}
                className={`p-4 cursor-pointer transition-colors ${
                  selectedLead?.id === lead.id
                    ? 'bg-primary-50 border-l-4 border-l-primary-600'
                    : 'hover:bg-neutral-50'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-neutral-900">{lead.name}</p>
                      <StatusBadge status={lead.status} />
                    </div>
                    <p className="mt-1 text-sm text-neutral-500 truncate">{lead.service}</p>
                    <p className="mt-1 text-xs text-neutral-400">{lead.date}</p>
                  </div>
                  <span className="text-xs text-neutral-400">#{lead.id}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="px-4 py-3 border-t border-neutral-200 flex items-center justify-center gap-2">
            <button className="px-3 py-1.5 text-sm font-medium text-neutral-600 bg-neutral-100 rounded-lg hover:bg-neutral-200">
              Précédent
            </button>
            <span className="text-sm text-neutral-500">Page 1 sur 62</span>
            <button className="px-3 py-1.5 text-sm font-medium text-neutral-600 bg-neutral-100 rounded-lg hover:bg-neutral-200">
              Suivant
            </button>
          </div>
        </div>

        {/* Lead detail */}
        <div className="bg-white rounded-xl shadow-sm border border-neutral-200">
          {selectedLead ? (
            <div className="p-6">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h3 className="text-lg font-semibold text-neutral-900">{selectedLead.name}</h3>
                  <p className="text-sm text-neutral-500">Lead #{selectedLead.id}</p>
                </div>
                <StatusBadge status={selectedLead.status} />
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-xs font-medium text-neutral-500 uppercase">Email</label>
                  <p className="mt-1 text-sm text-neutral-900">{selectedLead.email}</p>
                </div>

                <div>
                  <label className="text-xs font-medium text-neutral-500 uppercase">Téléphone</label>
                  <p className="mt-1 text-sm text-neutral-900">{selectedLead.phone}</p>
                </div>

                <div>
                  <label className="text-xs font-medium text-neutral-500 uppercase">Service demandé</label>
                  <p className="mt-1 text-sm text-neutral-900">{selectedLead.service}</p>
                </div>

                <div>
                  <label className="text-xs font-medium text-neutral-500 uppercase">Date de réception</label>
                  <p className="mt-1 text-sm text-neutral-900">{selectedLead.date}</p>
                </div>

                <div>
                  <label className="text-xs font-medium text-neutral-500 uppercase">Message</label>
                  <p className="mt-1 text-sm text-neutral-700 bg-neutral-50 p-3 rounded-lg">
                    {selectedLead.message}
                  </p>
                </div>

                <div>
                  <label className="text-xs font-medium text-neutral-500 uppercase">Changer le statut</label>
                  <select className="mt-1 w-full px-3 py-2 text-sm bg-neutral-50 border border-neutral-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent">
                    <option value="new">Nouveau</option>
                    <option value="contacted">Contacté</option>
                    <option value="qualified">Qualifié</option>
                    <option value="converted">Converti</option>
                    <option value="closed">Fermé</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-medium text-neutral-500 uppercase">Notes internes</label>
                  <textarea
                    rows={3}
                    placeholder="Ajouter une note..."
                    className="mt-1 w-full px-3 py-2 text-sm bg-neutral-50 border border-neutral-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                  ></textarea>
                </div>

                <div className="flex gap-2 pt-4">
                  <button className="flex-1 px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 transition-colors">
                    Enregistrer
                  </button>
                  <button className="px-4 py-2 bg-neutral-100 text-neutral-700 text-sm font-medium rounded-lg hover:bg-neutral-200 transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </button>
                  <button className="px-4 py-2 bg-neutral-100 text-neutral-700 text-sm font-medium rounded-lg hover:bg-neutral-200 transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-6 text-center">
              <div className="w-16 h-16 bg-neutral-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <p className="text-sm text-neutral-500">
                Sélectionnez un lead pour voir les détails
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
