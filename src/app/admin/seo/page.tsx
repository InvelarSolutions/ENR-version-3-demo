'use client';

const seoExpressions = [
  { id: 1, expression: 'Quelles sont les aides de l\'État pour les panneaux solaires à Lille ?', words: 11, status: 'active' },
  { id: 2, expression: 'prix remplacement de chaudière fioul par pompe à chaleur à Luxembourg', words: 13, status: 'active' },
  { id: 3, expression: 'prix installation panneaux solaires avec aide de l\'État à Lille', words: 10, status: 'active' },
  { id: 4, expression: 'prix installation borne de recharge électrique à Lille', words: 8, status: 'active' },
  { id: 5, expression: 'Pose et installation de borne de recharge de voiture électrique Luxembourg', words: 11, status: 'active' },
  { id: 6, expression: 'Devis gratuit entreprise de panneaux solaires pour installation d\'un carport solaire à Luxembourg', words: 13, status: 'active' },
  { id: 7, expression: 'AIDE PHOTOVOLTAÏQUE ET POMPE A CHALEUR LUXEMBOURG TIERS PAYANT 2026', words: 11, status: 'active' },
];

export default function SeoPage() {
  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">SEO - Référencement</h1>
          <p className="mt-1 text-sm text-neutral-500">
            Gérez vos expressions de référencement longue traîne
          </p>
        </div>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-neutral-200">
          <div className="flex items-center justify-between">
            <div className="w-12 h-12 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <div className="mt-4">
            <p className="text-2xl font-bold text-neutral-900">97</p>
            <p className="text-sm text-neutral-500">Expressions publiées</p>
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-neutral-200">
          <div className="flex items-center justify-between">
            <div className="w-12 h-12 bg-accent-100 text-accent-600 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
          </div>
          <div className="mt-4">
            <p className="text-2xl font-bold text-neutral-900">41</p>
            <p className="text-sm text-neutral-500">À ajouter (objectif: 138)</p>
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-neutral-200">
          <div className="flex items-center justify-between">
            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
              </svg>
            </div>
          </div>
          <div className="mt-4">
            <p className="text-2xl font-bold text-neutral-900">7/90</p>
            <p className="text-sm text-neutral-500">Quota utilisé</p>
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-neutral-200">
          <div className="flex items-center justify-between">
            <div className="w-12 h-12 bg-green-100 text-green-600 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
          </div>
          <div className="mt-4">
            <p className="text-2xl font-bold text-neutral-900">+23%</p>
            <p className="text-sm text-neutral-500">Croissance SEO</p>
          </div>
        </div>
      </div>

      {/* Add new expression */}
      <div className="bg-white rounded-xl shadow-sm border border-neutral-200 p-6">
        <h2 className="text-lg font-semibold text-neutral-900 mb-4">Ajouter une expression</h2>
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Expression optimisée pour le référencement..."
              className="w-full px-4 py-3 text-sm bg-neutral-50 border border-neutral-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
            <p className="mt-2 text-xs text-neutral-500">
              * Une expression doit contenir au minimum 7 mots. Afin de permettre une bonne indexation, 6 annonces doivent être créées par mois pour pouvoir ajouter une nouvelle expression.
            </p>
          </div>
          <button className="px-6 py-3 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 transition-colors whitespace-nowrap">
            Enregistrer l&apos;expression
          </button>
        </div>
      </div>

      {/* Progress bar */}
      <div className="bg-white rounded-xl shadow-sm border border-neutral-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-neutral-900">Progression vers l&apos;objectif</h2>
          <span className="text-sm font-medium text-primary-600">70%</span>
        </div>
        <div className="w-full bg-neutral-100 rounded-full h-4">
          <div
            className="bg-gradient-to-r from-primary-400 to-primary-600 h-4 rounded-full transition-all duration-500"
            style={{ width: '70%' }}
          ></div>
        </div>
        <div className="flex justify-between mt-2 text-xs text-neutral-500">
          <span>0</span>
          <span>97 expressions publiées</span>
          <span>Objectif: 138</span>
        </div>
      </div>

      {/* Expressions list */}
      <div className="bg-white rounded-xl shadow-sm border border-neutral-200">
        <div className="p-6 border-b border-neutral-200">
          <h2 className="text-lg font-semibold text-neutral-900">Expressions en cours d&apos;exploitation</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-neutral-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Expression
                </th>
                <th className="px-6 py-3 text-center text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Mots
                </th>
                <th className="px-6 py-3 text-center text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Statut
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200">
              {seoExpressions.map((expr) => (
                <tr key={expr.id} className="hover:bg-neutral-50">
                  <td className="px-6 py-4">
                    <p className="text-sm text-neutral-900">{expr.expression}</p>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
                      {expr.words}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700">
                      Actif
                    </span>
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
      </div>

      {/* SEO Tips */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-xl p-6 text-white">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-2">Conseil SEO</h3>
            <p className="text-primary-100 text-sm">
              Les expressions de longue traîne sont composées de 3 à 10 mots clés qui sont très spécifiques à une information ou un produit que vous proposez et associés à une zone géographique. Ce sont ces mots clés que les internautes utilisent dans Google lorsqu&apos;ils ont une idée très précise de ce qu&apos;ils recherchent sur internet.
            </p>
            <p className="mt-2 text-primary-100 text-sm">
              Google invite les internautes à être de plus en plus précis afin de trouver rapidement une réponse à leur besoin.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
