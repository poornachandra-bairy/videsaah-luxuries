import Navbar from '../../components/Navbar';
import IngredientGrid from '../../components/IngredientGrid';

export default function IngredientsPage() {
    return (
        <main>
            <Navbar />
            <div style={{ paddingTop: '100px' }}>
                <div style={{ padding: '6rem 2rem', textAlign: 'center', background: '#fcfbf9' }}>
                    <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '4rem', color: 'var(--color-charcoal)' }}>Our Garden</h1>
                    <p style={{ fontFamily: 'var(--font-sans)', marginTop: '1rem', color: 'var(--color-taupe)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Sourcing with integrity</p>
                </div>
                <IngredientGrid />
            </div>
        </main>
    );
}
