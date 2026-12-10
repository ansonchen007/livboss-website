import Link from 'next/link';
import Header from '@/components/Header';
import { getTranslations } from 'next-intl/server';

export default async function NotFound() {
  const t = await getTranslations('notFound');

  return (
    <>
      <Header isActive={true} />
      <article className="min-h-screen bg-white pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto">
          {/* Back button */}
          <Link 
            href="/health-center"
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-8 text-sm"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            {t('backHealth')}
          </Link>

          {/* 404 Content */}
          <div className="text-center max-w-2xl mx-auto">
            <h1 className="text-9xl font-light text-primary mb-4">404</h1>
            <h2 className="text-3xl font-light text-deep-brown mb-6">
              {t('title')}
            </h2>
            <p className="text-lg text-text-primary/70 mb-8">
              {t('description')}
            </p>
            <Link 
              href="/"
              className="inline-block px-8 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
            >
              {t('backHome')}
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
