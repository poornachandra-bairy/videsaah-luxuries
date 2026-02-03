import Navbar from '../../components/Navbar';

export default function CartPage() {
    return (
        <main>
            <Navbar />
            <div style={{ paddingTop: '150px', paddingLeft: '2rem', paddingRight: '2rem', textAlign: 'center', minHeight: '80vh' }}>
                <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '3rem', color: 'var(--color-charcoal)' }}>Your Rituals</h1>
                <p style={{ fontFamily: 'var(--font-sans)', marginTop: '2rem', color: 'var(--color-taupe)' }}>Your cart is currently empty.</p>
                <a href="/" style={{ display: 'inline-block', marginTop: '2rem', borderBottom: '1px solid var(--color-charcoal)', paddingBottom: '5px', textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '0.1em' }}>Return to Shop</a>
            </div>
        </main>
    );
}
