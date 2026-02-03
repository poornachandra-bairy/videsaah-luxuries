'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';

const articles = [
    { title: "The Art of Slow Living", category: "Mindfulness", date: "Oct 12", image: "/images/mood_calm.png" },
    { title: "Scentscaping Your Sanctuary", category: "Rituals", date: "Sep 28", image: "/images/mood_focus.png" },
];

export default function JournalPreview() {
    return (
        <section style={{ padding: '8rem 2rem', background: 'var(--color-ivory)' }}>
            <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4rem', alignItems: 'baseline' }}>
                    <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '3rem', color: 'var(--color-charcoal)' }}>The Journal</h2>
                    <a href="#" style={{ fontFamily: 'var(--font-sans)', fontSize: '0.8rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}>Read All</a>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '4rem' }}>
                    {articles.map((article, i) => (
                        <div key={i} style={{ cursor: 'pointer' }} className="journal-article">
                            <div style={{ height: '500px', position: 'relative', marginBottom: '2rem', overflow: 'hidden' }}>
                                <Image
                                    src={article.image}
                                    alt={article.title}
                                    fill
                                    style={{ objectFit: 'cover', transition: 'transform 0.5s' }}
                                    className="journal-img"
                                />
                            </div>
                            <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.75rem', color: 'var(--color-taupe)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>
                                {article.category} — {article.date}
                            </div>
                            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', color: 'var(--color-charcoal)' }}>{article.title}</h3>
                        </div>
                    ))}
                </div>
                <style jsx global>{`
          .journal-img:hover {
            transform: scale(1.03);
          }
          @media (max-width: 768px) {
            div[style*="grid-template-columns"] {
              grid-template-columns: 1fr !important;
            }
          }
        `}</style>
            </div>
        </section>
    );
}
