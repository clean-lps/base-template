import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Layout } from '@/components/layout';
import { SEOHead } from '@/components/common';

export default function GalleryPage() {
  const { t } = useTranslation();
  const [selectedCategory, setSelectedCategory] = useState('all');

  const galleryItems = t('gallery.items', { returnObjects: true }) as Array<{
    id: number;
    title: string;
    category: string;
    description: string;
  }>;

  const categories = t('gallery.categories', { returnObjects: true }) as Record<string, string>;

  const filteredItems = selectedCategory === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === selectedCategory);

  return (
    <Layout>
      <SEOHead 
        title={t('gallery.seo_title')} 
        description={t('gallery.seo_description')} 
        pathname="/gallery" 
      />
      
      <div className="py-16 bg-(--color-bg-light)">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              {t('gallery.title')}
            </h1>
            <p className="text-xl text-(--color-text-muted) max-w-3xl mx-auto">
              {t('gallery.subtitle')}
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {Object.entries(categories).map(([key, value]) => (
              <button
                key={key}
                onClick={() => setSelectedCategory(key)}
                className={`px-4 py-2 rounded-full font-medium transition-colors duration-200 ${
                  selectedCategory === key
                    ? 'bg-(--color-primary) text-white'
                    : 'bg-(--color-bg-surface) text-gray-700 hover:bg-(--color-border-dark)'
                }`}
              >
                {value}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                <div className="aspect-w-16 aspect-h-12 bg-linear-to-br from-blue-400 to-purple-600">
                  <div className="absolute inset-0 flex items-center justify-center p-6">
                    <div className="text-center text-white">
                      <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg
                          className="w-10 h-10"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                          />
                        </svg>
                      </div>
                      <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
                      <p className="text-sm opacity-90 mb-3">{item.description}</p>
                      <span className="inline-block px-3 py-1 bg-white/20 rounded-full text-xs">
                        {categories[item.category]}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-opacity duration-300" />
              </div>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <div className="text-center py-12">
              <p className="text-(--color-text-muted) text-lg">
                {t('gallery.no_items')}
              </p>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
