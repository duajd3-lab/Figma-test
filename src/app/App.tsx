import { lazy, Suspense } from "react";
import { Header } from "./components/Header";
import { SkipToContent } from "./components/SkipToContent";
import { SEOHead } from "./components/SEOHead";
import { HeroSection } from "./components/HeroSection";
import { LoadingSpinner } from "./components/LoadingSpinner";
import { ErrorBoundary } from "./components/ErrorBoundary";

// Lazy load 비-크리티컬 컴포넌트들
const RoomListSection = lazy(() => import("./components/RoomListSection").then(m => ({ default: m.RoomListSection })));
const SpecialSection = lazy(() => import("./components/SpecialSection").then(m => ({ default: m.SpecialSection })));
const PoolSection = lazy(() => import("./components/PoolSection").then(m => ({ default: m.PoolSection })));
const TourSpotSection = lazy(() => import("./components/TourSpotSection").then(m => ({ default: m.TourSpotSection })));
const GallerySection = lazy(() => import("./components/GallerySection").then(m => ({ default: m.GallerySection })));
const Footer = lazy(() => import("./components/Footer").then(m => ({ default: m.Footer })));

export default function App() {
  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-white">
        <SEOHead />
        <SkipToContent />
        <Header />
        <main id="main-content">
          <HeroSection />
          <Suspense fallback={<div className="h-screen w-full bg-gray-50" />}>
            <RoomListSection />
            <SpecialSection />
            <PoolSection />
            <TourSpotSection />
            <GallerySection />
          </Suspense>
        </main>
        <Suspense fallback={<div className="h-64 w-full bg-gray-50" />}>
          <Footer />
        </Suspense>
      </div>
    </ErrorBoundary>
  );
}