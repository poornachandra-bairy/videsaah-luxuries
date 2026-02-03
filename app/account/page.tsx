import Navbar from '../../components/Navbar';

export default function AccountPage() {
    return (
        <main>
            <Navbar />
            <div style={{ paddingTop: '150px', paddingLeft: '2rem', paddingRight: '2rem', textAlign: 'center', minHeight: '80vh' }}>
                <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '3rem', color: 'var(--color-charcoal)' }}>Account</h1>
                <div style={{ maxWidth: '400px', margin: '4rem auto', textAlign: 'left' }}>
                    <div style={{ marginBottom: '2rem' }}>
                        <label style={{ display: 'block', fontFamily: 'var(--font-sans)', fontSize: '0.8rem', letterSpacing: '0.1em', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Email</label>
                        <input type="email" style={{ width: '100%', padding: '1rem', background: 'transparent', border: '1px solid #ccc', fontFamily: 'var(--font-sans)' }} placeholder="email@example.com" />
                    </div>
                    <div style={{ marginBottom: '2rem' }}>
                        <label style={{ display: 'block', fontFamily: 'var(--font-sans)', fontSize: '0.8rem', letterSpacing: '0.1em', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Password</label>
                        <input type="password" style={{ width: '100%', padding: '1rem', background: 'transparent', border: '1px solid #ccc', fontFamily: 'var(--font-sans)' }} />
                    </div>
                    <button style={{ width: '100%', padding: '1rem', background: 'var(--color-charcoal)', color: '#fff', border: 'none', textTransform: 'uppercase', letterSpacing: '0.2em', cursor: 'pointer' }}>Sign In</button>
                </div>
            </div>
        </main>
    );
}
