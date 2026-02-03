import Navbar from '../../components/Navbar';
import JournalPreview from '../../components/JournalPreview';

export default function JournalPage() {
    return (
        <main>
            <Navbar />
            <div style={{ paddingTop: '100px' }}>
                <div style={{ padding: '6rem 2rem', textAlign: 'center' }}>
                    <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '4rem', color: 'var(--color-charcoal)' }}>The Journal</h1>
                    <p style={{ fontFamily: 'var(--font-sans)', marginTop: '1rem', color: 'var(--color-taupe)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Insights for slow living</p>
                </div>
                <JournalPreview />
                {/* Expanded content could go here */}
            </div>
        </main>
    );
}
