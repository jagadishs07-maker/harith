'use client';
import { useState, useCallback, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

import Loader from '@/components/Loader';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import ProductGrid from '@/components/ProductGrid';
import FeatureSection from '@/components/FeatureSection';
import AdditionalProducts from '@/components/AdditionalProducts';
import Footer from '@/components/Footer';
import CartToast from '@/components/CartToast';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Home() {
  const [loaded, setLoaded] = useState(false);
  const [toast, setToast] = useState({ visible: false, message: '' });

  // Lenis smooth scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    const raf = (time: number) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);

    // Sync Lenis with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
    };
  }, []);

  const handleLoaderComplete = useCallback(() => {
    setLoaded(true);
  }, []);

  const handleAddToCart = useCallback((product: { name: string }) => {
    setToast({ visible: true, message: `${product.name} added to bag` });
    setTimeout(() => setToast(prev => ({ ...prev, visible: false })), 2500);
  }, []);

  return (
    <>
      <Loader onComplete={handleLoaderComplete} />

      {/* Page content */}
      <div style={{ opacity: loaded ? 1 : 0, transition: 'opacity 0.4s ease' }}>
        <Navbar />
        <main>
          <Hero />
          <ProductGrid onAddToCart={handleAddToCart} />
          <FeatureSection />
          <AdditionalProducts onAddToCart={handleAddToCart} />
        </main>
        <Footer />
      </div>

      <CartToast message={toast.message} visible={toast.visible} />
    </>
  );
}
