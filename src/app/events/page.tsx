export default function Events() {
    const seminars = [
        {
            id: 1,
            title: "Becoming a Freelancer",
            subtitle: "Women in Tech - start your own business course",
            date: "Registration Open",
            description: "A comprehensive course designed to empower women in tech to launch and grow their own successful consulting businesses. Learn strategy, branding, pricing, and client acquisition from industry experts."
        }
    ];

    const paymentLink = "https://pay.bluevine.com/p/11f6e9b3f5884eca8441ab61ad0a9622/pay/";

    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '4rem 2rem' }}>
            <h1 style={{ fontSize: '3rem', marginBottom: '3rem', textAlign: 'center' }}>
                Upcoming Seminars
            </h1>

            <div style={{ display: 'grid', gap: '2rem', maxWidth: '800px', margin: '0 auto' }}>
                {seminars.map((seminar) => (
                    <div key={seminar.id} style={{
                        padding: '3rem',
                        background: 'linear-gradient(145deg, var(--secondary), #1e293b)',
                        borderRadius: 'var(--border-radius)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '1.5rem',
                        border: '1px solid rgba(255,255,255,0.05)',
                        boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
                    }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <h2 style={{ fontSize: '2.2rem', color: '#fff' }}>{seminar.title}</h2>
                            <h3 style={{ fontSize: '1.2rem', color: 'var(--accent)', fontWeight: 'normal', textTransform: 'uppercase', letterSpacing: '1px' }}>
                                {seminar.subtitle}
                            </h3>
                        </div>

                        <p style={{ lineHeight: 1.8, fontSize: '1.1rem', opacity: 0.9 }}>
                            {seminar.description}
                        </p>

                        <div style={{ marginTop: '2rem', textAlign: 'center' }}>
                            <a
                                href={paymentLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                    display: 'inline-block',
                                    background: 'var(--primary)', // Navy Blue
                                    color: '#fff',
                                    padding: '1.2rem 3rem',
                                    borderRadius: '30px',
                                    fontWeight: 'bold',
                                    textTransform: 'uppercase',
                                    letterSpacing: '2px',
                                    boxShadow: '0 4px 20px rgba(0, 51, 102, 0.4)',
                                    transition: 'transform 0.2s',
                                    textDecoration: 'none'
                                }}
                            >
                                Register Now
                            </a>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
