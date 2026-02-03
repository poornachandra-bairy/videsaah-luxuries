'use client';

import React, { useEffect } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import BrandStory from '../components/BrandStory';
import RitualMoods from '../components/RitualMoods';
import FeaturedCollection from '../components/FeaturedCollection';
import IngredientGrid from '../components/IngredientGrid';
import SocialProof from '../components/SocialProof';
import JournalPreview from '../components/JournalPreview';

export default function Home() {

  useEffect(() => {
    (async () => {
      const LocomotiveScroll = (await import('locomotive-scroll')).default
      const locomotiveScroll = new LocomotiveScroll();
    })()
  }, []);

  return (
    <main style={{ background: 'var(--color-ivory)', minHeight: '100vh', overflowX: 'hidden' }}>
      <Navbar />
      <Hero />
      <BrandStory />
      <RitualMoods />
      <FeaturedCollection />
      <IngredientGrid />
      <SocialProof />
      <JournalPreview />

      <footer style={{ padding: '6rem 2rem', borderTop: '1px solid rgba(0,0,0,0.05)', textAlign: 'center', background: '#eaeaec' }}>
        <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', marginBottom: '2rem', letterSpacing: '-0.02em', color: 'var(--color-charcoal)' }}>VEDISAAH</h2>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '3rem', fontFamily: 'var(--font-sans)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--color-taupe)', flexWrap: 'wrap' }}>
          <a href="/rituals">Shop Rituals</a>
          <a href="/ingredients">Our Ingredients</a>
          <a href="/journal">Journal</a>
          <a href="#">Contact</a>
        </div>
        <div style={{ marginTop: '4rem', opacity: 0.5, fontSize: '0.75rem', fontFamily: 'var(--font-sans)' }}>
          © 2026 Vedisaah Luxuries. Crafted with intention.
        </div>
      </footer>
    </main>
  );
}
