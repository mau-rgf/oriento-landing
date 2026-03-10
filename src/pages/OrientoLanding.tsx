import { lazy, Suspense, useEffect, useRef } from 'react';
import OrientoNavbar from '@/components/oriento-landing/OrientoNavbar';
import OrientoHero from '@/components/oriento-landing/OrientoHero';
import { I18nProvider, useT } from '@/i18n/context';

// Lazy load: Three.js colmeia (pesado ~600KB)
const HoneycombBackground = lazy(() => import('@/components/oriento-landing/HoneycombBackground'));

// Lazy load tudo que esta abaixo do fold
const OrientoDemoAnimation = lazy(() => import('@/components/oriento-landing/OrientoDemoAnimation'));
const OrientoPainPoints = lazy(() => import('@/components/oriento-landing/OrientoPainPoints'));
const OrientoSocialProof = lazy(() => import('@/components/oriento-landing/OrientoSocialProof'));
const OrientoProductShowcase = lazy(() => import('@/components/oriento-landing/OrientoProductShowcase'));
const OrientoPlatforms = lazy(() => import('@/components/oriento-landing/OrientoPlatforms'));
const OrientoMazeSection = lazy(() => import('@/components/oriento-landing/OrientoMazeSection'));
const OrientoWhatsAppScroll = lazy(() => import('@/components/oriento-landing/OrientoWhatsAppScroll'));
const OrientoResults = lazy(() => import('@/components/oriento-landing/OrientoResults'));
const OrientoTestimonials = lazy(() => import('@/components/oriento-landing/OrientoTestimonials'));
const OrientoPricing = lazy(() => import('@/components/oriento-landing/OrientoPricing'));
const OrientoFAQ = lazy(() => import('@/components/oriento-landing/OrientoFAQ'));
const OrientoFooter = lazy(() => import('@/components/oriento-landing/OrientoFooter'));

const OrientoLandingInner = () => {
  const mouseWorldRef = useRef<[number, number] | null>(null);
  const { t } = useT('common');

  useEffect(() => {
    document.title = t('page_title');
    document.documentElement.classList.add('public-page');
    return () => {
      document.documentElement.classList.remove('public-page');
      document.title = t('page_title_default');
    };
  }, [t]);

  return (
    <div className="min-h-screen bg-white font-aldrich">
      <style>{`
        @keyframes gradientShift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
      `}</style>

      <OrientoNavbar />
      <main>
        {/* Hero + Demo com colmeia 3D */}
        <div
          className="relative bg-white"
          onMouseLeave={() => {
            mouseWorldRef.current = null;
          }}
        >
          <div className="absolute inset-0 z-0 overflow-hidden">
            <Suspense fallback={null}>
              <HoneycombBackground mouseWorldRef={mouseWorldRef} />
            </Suspense>
          </div>
          <OrientoHero />
          <Suspense fallback={null}>
            <OrientoDemoAnimation />
          </Suspense>
        </div>
        <Suspense fallback={null}>
          <OrientoPainPoints />
          <OrientoSocialProof />
          <OrientoProductShowcase />
          <OrientoPlatforms />
          <OrientoMazeSection />
          <OrientoWhatsAppScroll />
          <OrientoResults />
          <OrientoTestimonials />
          <OrientoPricing />
          <OrientoFAQ />
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <OrientoFooter />
      </Suspense>
    </div>
  );
};

const OrientoLanding = () => (
  <I18nProvider>
    <OrientoLandingInner />
  </I18nProvider>
);

export default OrientoLanding;
