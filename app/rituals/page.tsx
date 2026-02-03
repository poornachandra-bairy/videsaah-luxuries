import Navbar from '../../components/Navbar';
import RitualMoods from '../../components/RitualMoods';
import FeaturedCollection from '../../components/FeaturedCollection';

export default function RitualsPage() {
    return (
        <main>
            <Navbar />
            <div style={{ paddingTop: '100px' }}>
                <div style={{ padding: '6rem 2rem', textAlign: 'center' }}>
                    <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '4rem', color: 'var(--color-charcoal)' }}>The Rituals</h1>
                    <p style={{ fontFamily: 'var(--font-sans)', marginTop: '1rem', color: 'var(--color-taupe)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Find your centered state</p>
                </div>
                <RitualMoods />
                <FeaturedCollection />
            </div>
        </main>
    );
}
