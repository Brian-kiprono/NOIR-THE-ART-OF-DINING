import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ALL_IMAGE_URLS } from './data/restaurantData';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ExperienceSection } from './components/ExperienceSection';
import { SignatureMenu } from './components/SignatureMenu';
import { Dish3DExperience } from './components/Dish3DExperience';
import { ChefStory } from './components/ChefStory';
import { InteriorShowcase } from './components/InteriorShowcase';
import { GallerySection } from './components/GallerySection';
import { ReservationSection } from './components/ReservationSection';
import { LocationContact } from './components/LocationContact';

gsap.registerPlugin(ScrollTrigger);

function preloadImage(url: string): Promise<void> {
  return new Promise((resolve) => {
    const img = new Image();
    img.referrerPolicy = 'no-referrer';
    img.onload = () => {
      if (typeof img.decode === 'function') {
        img.decode().then(resolve).catch(resolve);
      } else {
        resolve();
      }
    };
    img.onerror = () => resolve();
    img.src = url;
  });
}

export default function App() {
  const rootRef = useRef<HTMLDivElement>(null);

  const [imagesDone, setImagesDone] = useState(0);
  const [fontsReady, setFontsReady] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [showPreloader, setShowPreloader] = useState(true);

  const totalImages = ALL_IMAGE_URLS.length;

  const handleSceneReady = useCallback(() => {
    setSceneReady(true);
  }, []);

  // Preload all compressed WebP images and fonts in the background
  useEffect(() => {
    let cancelled = false;

    ALL_IMAGE_URLS.forEach((url) => {
      preloadImage(url).then(() => {
        if (!cancelled) {
          setImagesDone((prev) => prev + 1);
        }
      });
    });

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready
        .then(() => {
          if (!cancelled) setFontsReady(true);
        })
        .catch(() => {
          if (!cancelled) setFontsReady(true);
        });
    } else {
      setFontsReady(true);
    }

    // Safety fallback cap so slow/headless environments never hang indefinitely
    const safetyTimer = window.setTimeout(() => {
      if (!cancelled) {
        setImagesDone(totalImages);
        setFontsReady(true);
        setSceneReady(true);
      }
    }, 6000);

    return () => {
      cancelled = true;
      window.clearTimeout(safetyTimer);
    };
  }, [totalImages]);

  // Compute aggregate progress: 80% images + 10% fonts + 10% 3D scene
  const imageFraction = totalImages > 0 ? Math.min(imagesDone / totalImages, 1) : 1;
  const progress =
    imageFraction * 80 + (fontsReady ? 10 : 0) + (sceneReady ? 10 : 0);

  // Reveal entire pre-rendered site all at once when every asset is ready
  useEffect(() => {
    if (imagesDone >= totalImages && fontsReady && sceneReady && !isReady) {
      const revealTimer = window.setTimeout(() => {
        setIsReady(true);
      }, 150);
      return () => window.clearTimeout(revealTimer);
    }
  }, [imagesDone, totalImages, fontsReady, sceneReady, isReady]);

  // Lock scrolling during preloader and unmount preloader cleanly after fade-out
  useEffect(() => {
    if (!isReady) {
      document.body.style.overflow = 'hidden';
      return;
    }
    document.body.style.overflow = '';
    const unmountTimer = window.setTimeout(() => {
      setShowPreloader(false);
    }, 520);
    return () => {
      document.body.style.overflow = '';
      window.clearTimeout(unmountTimer);
    };
  }, [isReady]);

  // Selective GSAP animations triggered right as the pre-rendered page reveals
  useEffect(() => {
    if (!isReady) return;
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('.hero-stagger', {
          y: 18,
          opacity: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });

        const revealItems = gsap.utils.toArray<HTMLElement>('.reveal-item');
        revealItems.forEach((item) => {
          gsap.from(item, {
            y: 16,
            duration: 0.65,
            ease: 'power2.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: item,
              start: 'top 90%',
              once: true,
            },
          });
        });

        ScrollTrigger.refresh();
      }, rootRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [isReady]);

  return (
    <div ref={rootRef} className="min-h-screen bg-[#111110] text-[#F6F3EC] overflow-x-clip">
      <Preloader progress={isReady ? 100 : Math.min(progress, 99)} visible={showPreloader} />

      <div
        aria-hidden={!isReady}
        className={`transition-opacity duration-500 ${
          isReady ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#C9AE7E] focus:text-[#111110] focus:text-xs focus:font-medium"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content">
          <Hero />
          <ExperienceSection />
          <SignatureMenu />
          <Dish3DExperience onSceneReady={handleSceneReady} />
          <ChefStory />
          <InteriorShowcase />
          <GallerySection />
          <ReservationSection />
        </main>

        <LocationContact />
      </div>
    </div>
  );
}
