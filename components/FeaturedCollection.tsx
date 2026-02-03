'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import ProductCard from './ProductCard';

const products = [
    {
        id: 1,
        name: "Sandalwood & Vetiver",
        description: "Grounding • Earthy • Calm",
        image: "/images/product_sandalwood.png",
        price: "₹1,800"
    },
    {
        id: 2,
        name: "Jasmine Jardin",
        description: "Uplifting • Floral • Grace",
        image: "/images/product_jasmine.png",
        price: "₹2,200"
    },
    {
        id: 3,
        name: "Himalayan Cedar",
        description: "Focus • Wood • Clarity",
        image: "/images/product_sandalwood.png", // using placeholder
        price: "₹1,950"
    }
];

export default function FeaturedCollection() {
    return (
        <section style={{ padding: '8rem 2rem', background: 'var(--color-ivory)' }}>
            <div style={{ maxWidth: '1400px', margin: '0 auto' }}>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '6rem' }}>
                    <h2 style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: 'clamp(2.5rem, 4vw, 3.5rem)',
                        color: 'var(--color-charcoal)',
                        fontWeight: 300,
                        lineHeight: 1.1
                    }}>
                        Curated<br />
                        <span style={{ fontStyle: 'italic', fontFamily: 'var(--font-serif)' }}>Rituals</span>
                    </h2>
                    <a href="#" style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: '0.8rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.15em',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.8rem',
                        paddingBottom: '5px',
                        borderBottom: '1px solid var(--color-charcoal)',
                        transition: 'opacity 0.3s'
                    }}
                        className="view-all"
                    >
                        View Collection <ArrowRight size={14} />
                    </a>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '4rem' }}>
                    {products.map((product, index) => (
                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ delay: index * 0.15, duration: 0.8 }}
                        >
                            <ProductCard
                                name={product.name}
                                description={product.description}
                                price={product.price}
                                image={product.image}
                            />
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
}
