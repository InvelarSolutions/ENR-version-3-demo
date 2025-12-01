'use client';

const galleries = [
  {
    id: 1,
    title: 'Installation Panneaux Solaires - Luxembourg Ville',
    images: 12,
    date: '24/11/2025',
    cover: '/images/Solar-panels.png',
  },
  {
    id: 2,
    title: 'Pompe à Chaleur Daikin - Esch-sur-Alzette',
    images: 8,
    date: '20/11/2025',
    cover: '/images/Solar-panel-landscape.png',
  },
  {
    id: 3,
    title: 'Carport Solaire - Dudelange',
    images: 6,
    date: '15/11/2025',
    cover: '/images/modern-solar-powered-home-at-sunset-photo.jpg',
  },
  {
    id: 4,
    title: 'Installation Complète - Differdange',
    images: 15,
    date: '10/11/2025',
    cover: '/images/solar-powered-home-stockcake.jpg',
  },
  {
    id: 5,
    title: 'Borne de Recharge - Bettembourg',
    images: 4,
    date: '05/11/2025',
    cover: '/images/promo-house-prime-luxembourg.png',
  },
  {
    id: 6,
    title: 'Panneaux Photovoltaïques - Mertzig',
    images: 10,
    date: '01/11/2025',
    cover: '/images/Solar-panels.png',
  },
  {
    id: 7,
    title: 'Rénovation Énergétique - Bridel',
    images: 18,
    date: '28/10/2025',
    cover: '/images/Solar-panel-landscape.png',
  },
  {
    id: 8,
    title: 'Installation Agricole - Frisange',
    images: 22,
    date: '25/10/2025',
    cover: '/images/modern-solar-powered-home-at-sunset-photo.jpg',
  },
];

export default function GalleryPage() {
  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">Galeries</h1>
          <p className="mt-1 text-sm text-neutral-500">
            Gérez vos galeries photos de projets
          </p>
        </div>
        <button className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 transition-colors">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Nouvelle galerie
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-neutral-200">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <p className="text-2xl font-bold text-neutral-900">8</p>
              <p className="text-sm text-neutral-500">Galeries</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-neutral-200">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <p className="text-2xl font-bold text-neutral-900">95</p>
              <p className="text-sm text-neutral-500">Photos totales</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-neutral-200">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-accent-100 text-accent-600 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
            </div>
            <div>
              <p className="text-2xl font-bold text-neutral-900">1.2 GB</p>
              <p className="text-sm text-neutral-500">Espace utilisé</p>
            </div>
          </div>
        </div>
      </div>

      {/* Gallery grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {galleries.map((gallery) => (
          <div
            key={gallery.id}
            className="bg-white rounded-xl shadow-sm border border-neutral-200 overflow-hidden group cursor-pointer hover:shadow-md transition-shadow"
          >
            {/* Cover image */}
            <div className="relative aspect-video bg-neutral-100">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center">
                <svg className="w-12 h-12 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                <button className="p-2 bg-white rounded-lg text-neutral-700 hover:bg-neutral-100">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </button>
                <button className="p-2 bg-white rounded-lg text-neutral-700 hover:bg-neutral-100">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </button>
              </div>
              {/* Image count badge */}
              <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs font-medium px-2 py-1 rounded">
                {gallery.images} photos
              </div>
            </div>
            {/* Info */}
            <div className="p-4">
              <h3 className="text-sm font-medium text-neutral-900 truncate">{gallery.title}</h3>
              <p className="mt-1 text-xs text-neutral-500">{gallery.date}</p>
            </div>
          </div>
        ))}

        {/* Add new gallery card */}
        <div className="bg-neutral-50 rounded-xl border-2 border-dashed border-neutral-300 flex flex-col items-center justify-center aspect-[4/3] cursor-pointer hover:border-primary-400 hover:bg-primary-50 transition-colors group">
          <div className="w-12 h-12 bg-neutral-200 group-hover:bg-primary-100 rounded-full flex items-center justify-center mb-3 transition-colors">
            <svg className="w-6 h-6 text-neutral-400 group-hover:text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          </div>
          <p className="text-sm font-medium text-neutral-600 group-hover:text-primary-600">Nouvelle galerie</p>
        </div>
      </div>
    </div>
  );
}
