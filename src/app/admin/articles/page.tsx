'use client';

import { useState } from 'react';

const articles = [
  { id: 1, title: 'De la Crise à la Solution : Comment Vaincre la Hausse des Coûts Énergétiques avec l\'Énergie Solaire', category: 'Actualités', created: '24/11/2025', modified: '24/11/2025', status: 'published', views: 1234 },
  { id: 2, title: 'Économisez Jusqu\'à 140 000 € Sur 25 Ans : Pourquoi Maintenant C\'est Le Moment Parfait Pour Passer au Solaire au Luxembourg', category: 'Actualités', created: '24/11/2025', modified: '24/11/2025', status: 'published', views: 987 },
  { id: 3, title: 'DAIKIN STAND BY MY', category: 'Partenaires', created: '24/11/2025', modified: '24/11/2025', status: 'draft', views: 0 },
  { id: 4, title: 'TIERS PAYANT', category: 'Aides', created: '31/10/2025', modified: '31/10/2025', status: 'published', views: 2156 },
  { id: 5, title: 'Installation de panneaux photovoltaïques pour hangars agricoles', category: 'Projets', created: '14/05/2025', modified: '14/05/2025', status: 'published', views: 1876 },
  { id: 6, title: 'Installation de panneaux photovoltaïques près de Nancy par ENR Lux', category: 'Projets', created: '06/05/2025', modified: '06/05/2025', status: 'published', views: 1543 },
  { id: 7, title: 'Installation de panneaux solaires au Luxembourg avec ENR Lux', category: 'Projets', created: '06/05/2025', modified: '06/05/2025', status: 'published', views: 2341 },
  { id: 8, title: 'Panneaux solaires : quel retour sur investissement (ROI) attendre au Luxembourg ?', category: 'Guides', created: '12/03/2025', modified: '14/03/2025', status: 'published', views: 3254 },
  { id: 9, title: 'Comment les panneaux solaires augmentent la valeur de votre propriété au Luxembourg', category: 'Guides', created: '12/03/2025', modified: '12/03/2025', status: 'published', views: 2876 },
  { id: 10, title: 'Entretien des panneaux solaires et pompes à chaleur : conseils pour maximiser la performance au Luxembourg', category: 'Guides', created: '12/03/2025', modified: '12/03/2025', status: 'published', views: 1987 },
];

const categories = ['Tous', 'Actualités', 'Projets', 'Guides', 'Partenaires', 'Aides'];

const StatusBadge = ({ status }: { status: string }) => {
  const styles: Record<string, string> = {
    published: 'bg-green-100 text-green-700',
    draft: 'bg-neutral-100 text-neutral-600',
    archived: 'bg-red-100 text-red-700',
  };

  const labels: Record<string, string> = {
    published: 'Publié',
    draft: 'Brouillon',
    archived: 'Archivé',
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${styles[status] || styles.draft}`}>
      {labels[status] || status}
    </span>
  );
};

export default function ArticlesPage() {
  const [selectedCategory, setSelectedCategory] = useState('Tous');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredArticles = articles.filter((article) => {
    const matchesCategory = selectedCategory === 'Tous' || article.category === selectedCategory;
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">Articles</h1>
          <p className="mt-1 text-sm text-neutral-500">
            Gérez vos articles et actualités
          </p>
        </div>
        <button className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 transition-colors">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Nouvel article
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-neutral-200 p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Search */}
          <div className="flex-1">
            <div className="relative">
              <input
                type="text"
                placeholder="Rechercher un article..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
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

          {/* Category filter */}
          <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-3 py-1.5 text-sm font-medium rounded-lg whitespace-nowrap transition-colors ${
                  selectedCategory === category
                    ? 'bg-primary-600 text-white'
                    : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Articles table */}
      <div className="bg-white rounded-xl shadow-sm border border-neutral-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-neutral-50 border-b border-neutral-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Titre
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Catégorie
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Création
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Vues
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Statut
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200">
              {filteredArticles.map((article) => (
                <tr key={article.id} className="hover:bg-neutral-50">
                  <td className="px-6 py-4">
                    <p className="text-sm font-medium text-primary-600 hover:text-primary-700 cursor-pointer truncate max-w-md">
                      {article.title}
                    </p>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-neutral-600">{article.category}</span>
                  </td>
                  <td className="px-6 py-4 text-sm text-neutral-500">
                    {article.created}
                  </td>
                  <td className="px-6 py-4 text-sm text-neutral-500">
                    {article.views.toLocaleString()}
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={article.status} />
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button className="p-1.5 text-neutral-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      </button>
                      <button className="p-1.5 text-neutral-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-6 py-4 border-t border-neutral-200 flex items-center justify-between">
          <p className="text-sm text-neutral-500">
            Affichage de <span className="font-medium">1</span> à <span className="font-medium">{filteredArticles.length}</span> sur <span className="font-medium">77</span> articles
          </p>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1.5 text-sm font-medium text-neutral-600 bg-neutral-100 rounded-lg hover:bg-neutral-200 transition-colors">
              Précédent
            </button>
            <button className="px-3 py-1.5 text-sm font-medium text-white bg-primary-600 rounded-lg">
              1
            </button>
            <button className="px-3 py-1.5 text-sm font-medium text-neutral-600 bg-neutral-100 rounded-lg hover:bg-neutral-200 transition-colors">
              2
            </button>
            <button className="px-3 py-1.5 text-sm font-medium text-neutral-600 bg-neutral-100 rounded-lg hover:bg-neutral-200 transition-colors">
              3
            </button>
            <button className="px-3 py-1.5 text-sm font-medium text-neutral-600 bg-neutral-100 rounded-lg hover:bg-neutral-200 transition-colors">
              Suivant
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
