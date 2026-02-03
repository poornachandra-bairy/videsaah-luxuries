'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

const ingredients = [
    { name: 'Mysore Sandalwood', origin: 'Karnataka, India', image: '/images/product_sandalwood.png' },
    { name: 'Jasmine Sambac', origin: 'Madurai, India', image: '/images/product_jasmine.png' },
    { name: 'Wild Vetiver', origin: 'Kannauj, India', image: '/images/mood_purify.png' }, // Fallback
];

export default function IngredientGrid() {
    return (
        <section style={{ padding: '8rem 2rem', background: '#fcfbf9' }}>
            <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
                <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
                    <h4 style={{ fontFamily: 'var(--font-sans)', fontSize: '0.8rem', letterSpacing: '0.2em', color: 'var(--color-taupe)', marginBottom: '1rem', textTransform: 'uppercase' }}>Transparency</h4>
                    <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '3rem', color: 'var(--color-charcoal)' }}>Pure Botanical Origins</h2>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2px', background: '#e5e5e5', border: '1px solid #e5e5e5' }}>
                    {ingredients.map((item, index) => (
                        <div key={index} style={{ background: '#fff', padding: '4rem 2rem', textAlign: 'center', position: 'relative' }}>
                            <div style={{ width: '150px', height: '150px', margin: '0 auto 2rem auto', borderRadius: '50%', overflow: 'hidden', position: 'relative' }}>
                                <Image src={item.image} alt={item.name} fill style={{ objectFit: 'cover' }} />
                            </div>
                            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', marginBottom: '0.5rem' }}>{item.name}</h3>
                            <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.8rem', color: 'var(--color-taupe)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{item.origin}</p>
                        </div>
                    ))}
                </div>

                <style jsx>{`
          @media (max-width: 900px) {
            div[style*="grid-template-columns"] {
              grid-template-columns: 1fr !important;
            }
          }
        `}</style>
            </div>
        </section>
    );
}
