'use client';

// Mock data for the demo
const stats = [
  { name: 'Articles', value: '77', change: '+12%', changeType: 'positive', color: 'bg-primary-500' },
  { name: 'Galeries', value: '8', change: '+2', changeType: 'positive', color: 'bg-blue-500' },
  { name: 'Messages', value: '611', change: '+23%', changeType: 'positive', color: 'bg-pink-500' },
  { name: 'Pages vues', value: '142,437', change: '+18%', changeType: 'positive', color: 'bg-accent-500' },
];

const recentLeads = [
  { id: 612, name: 'Jean Dupont', email: 'jean.dupont@email.lu', date: '01/12/2025', type: 'Devis Panneaux Solaires', status: 'new' },
  { id: 611, name: 'Marie Weber', email: 'marie.weber@email.lu', date: '24/11/2025', type: 'Contact Pompe à Chaleur', status: 'contacted' },
  { id: 610, name: 'Pierre Schmit', email: 'p.schmit@company.lu', date: '24/11/2025', type: 'Devis Installation', status: 'qualified' },
  { id: 609, name: 'Sophie Muller', email: 'sophie.m@email.lu', date: '23/11/2025', type: 'Rendez-vous', status: 'new' },
  { id: 608, name: 'Thomas Klein', email: 'thomas.klein@email.lu', date: '23/11/2025', type: 'Devis Carport Solaire', status: 'converted' },
];

const recentArticles = [
  { title: 'De la Crise à la Solution : Comment Vaincre la Hausse des Coûts Énergétiques', date: '24/11/2025', views: 1234, status: 'published' },
  { title: 'Économisez Jusqu\'à 140 000 € Sur 25 Ans avec le Solaire', date: '24/11/2025', views: 987, status: 'published' },
  { title: 'DAIKIN STAND BY MY', date: '24/11/2025', views: 654, status: 'draft' },
  { title: 'Installation de panneaux solaires au Luxembourg avec ENR Lux', date: '06/05/2025', views: 2341, status: 'published' },
];

const trafficSources = [
  { name: 'Recherche Google', value: 57, color: 'bg-blue-500' },
  { name: 'Direct', value: 23, color: 'bg-primary-500' },
  { name: 'Réseaux sociaux', value: 12, color: 'bg-pink-500' },
  { name: 'Autres sites', value: 8, color: 'bg-accent-500' },
];

const StatusBadge = ({ status }: { status: string }) => {
  const styles: Record<string, string> = {
    new: 'bg-blue-100 text-blue-700',
    contacted: 'bg-yellow-100 text-yellow-700',
    qualified: 'bg-purple-100 text-purple-700',
    converted: 'bg-green-100 text-green-700',
    published: 'bg-green-100 text-green-700',
    draft: 'bg-neutral-100 text-neutral-600',
  };

  const labels: Record<string, string> = {
    new: 'Nouveau',
    contacted: 'Contacté',
    qualified: 'Qualifié',
    converted: 'Converti',
    published: 'Publié',
    draft: 'Brouillon',
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${styles[status] || styles.draft}`}>
      {labels[status] || status}
    </span>
  );
};

export default function AdminDashboard() {
  return (
    <div className="space-y-8">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-bold text-neutral-900">Tableau de bord</h1>
        <p className="mt-1 text-sm text-neutral-500">
          Bienvenue sur votre espace d&apos;administration ENR LUX
        </p>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div
            key={stat.name}
            className="bg-white rounded-xl p-6 shadow-sm border border-neutral-200"
          >
            <div className="flex items-center justify-between">
              <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                <span className="text-white text-xl font-bold">{stat.value.charAt(0)}</span>
              </div>
              <span className={`text-sm font-medium ${stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'}`}>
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

      {/* Objectives card */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-neutral-200">
        <h2 className="text-lg font-semibold text-neutral-900 mb-4">Vos objectifs</h2>
        <div className="flex flex-col md:flex-row md:items-center gap-6">
          {/* Circular progress */}
          <div className="relative w-40 h-40 mx-auto md:mx-0">
            <svg className="w-40 h-40 transform -rotate-90">
              <circle
                cx="80"
                cy="80"
                r="70"
                stroke="#e5e5e5"
                strokeWidth="12"
                fill="none"
              />
              <circle
                cx="80"
                cy="80"
                r="70"
                stroke="#22c55e"
                strokeWidth="12"
                fill="none"
                strokeDasharray={`${(97 / 138) * 440} 440`}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-bold text-primary-500">97</span>
              <span className="text-sm text-neutral-500">/138</span>
            </div>
          </div>

          <div className="flex-1 space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-neutral-600">Objectif mois : 6 publications</span>
                <span className="font-medium text-neutral-900">97 publiées</span>
              </div>
              <div className="w-full bg-neutral-200 rounded-full h-2">
                <div className="bg-primary-500 h-2 rounded-full" style={{ width: '70%' }}></div>
              </div>
            </div>
            <p className="text-sm text-neutral-600">
              <span className="font-medium text-primary-600">ENCORE UN EFFORT,</span><br />
              VOTRE VISIBILITÉ N&apos;ATTEND QUE VOUS !
            </p>
          </div>
        </div>
      </div>

      {/* Two column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent leads */}
        <div className="bg-white rounded-xl shadow-sm border border-neutral-200">
          <div className="p-6 border-b border-neutral-200">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-neutral-900">Messages récents</h2>
              <a href="/admin/leads" className="text-sm text-primary-600 hover:text-primary-700 font-medium">
                Voir tout
              </a>
            </div>
          </div>
          <div className="divide-y divide-neutral-200">
            {recentLeads.slice(0, 4).map((lead) => (
              <div key={lead.id} className="p-4 hover:bg-neutral-50">
                <div className="flex items-start justify-between">
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-neutral-900 truncate">{lead.name}</p>
                    <p className="text-sm text-neutral-500 truncate">{lead.type}</p>
                  </div>
                  <StatusBadge status={lead.status} />
                </div>
                <p className="mt-1 text-xs text-neutral-400">{lead.date}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Traffic sources */}
        <div className="bg-white rounded-xl shadow-sm border border-neutral-200">
          <div className="p-6 border-b border-neutral-200">
            <h2 className="text-lg font-semibold text-neutral-900">Sources de trafic</h2>
          </div>
          <div className="p-6">
            <div className="flex items-center justify-center mb-6">
              {/* Simple pie chart representation */}
              <div className="relative w-40 h-40">
                <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                  <circle cx="50" cy="50" r="40" fill="none" stroke="#3b82f6" strokeWidth="20" strokeDasharray="143.26 251.33" />
                  <circle cx="50" cy="50" r="40" fill="none" stroke="#22c55e" strokeWidth="20" strokeDasharray="57.73 251.33" strokeDashoffset="-143.26" />
                  <circle cx="50" cy="50" r="40" fill="none" stroke="#ec4899" strokeWidth="20" strokeDasharray="30.16 251.33" strokeDashoffset="-200.99" />
                  <circle cx="50" cy="50" r="40" fill="none" stroke="#f97316" strokeWidth="20" strokeDasharray="20.11 251.33" strokeDashoffset="-231.15" />
                </svg>
              </div>
            </div>
            <div className="space-y-3">
              {trafficSources.map((source) => (
                <div key={source.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${source.color}`}></div>
                    <span className="text-sm text-neutral-600">{source.name}</span>
                  </div>
                  <span className="text-sm font-medium text-neutral-900">{source.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Recent articles */}
      <div className="bg-white rounded-xl shadow-sm border border-neutral-200">
        <div className="p-6 border-b border-neutral-200">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-neutral-900">Articles récents</h2>
            <a href="/admin/articles" className="text-sm text-primary-600 hover:text-primary-700 font-medium">
              Voir tout
            </a>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-neutral-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Titre
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Vues
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Statut
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200">
              {recentArticles.map((article, index) => (
                <tr key={index} className="hover:bg-neutral-50">
                  <td className="px-6 py-4">
                    <p className="text-sm font-medium text-neutral-900 truncate max-w-md">
                      {article.title}
                    </p>
                  </td>
                  <td className="px-6 py-4 text-sm text-neutral-500">
                    {article.date}
                  </td>
                  <td className="px-6 py-4 text-sm text-neutral-500">
                    {article.views.toLocaleString()}
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={article.status} />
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
