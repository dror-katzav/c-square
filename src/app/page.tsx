export default function Home() {
  const clients = [
    "Hadassah Hospital",
    "Citi Bank",
    "First Manahatte",
    "LeO",
    "4girls"
  ];

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>

      {/* Hero Section */}
      <section style={{
        minHeight: '70vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        padding: '4rem 0'
      }}>
        <h1 style={{
          fontSize: '4.5rem',
          marginBottom: '1.5rem',
          background: 'linear-gradient(to right, #fff, #a5b4fc)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          lineHeight: 1.1
        }}>
          Strategic Consulting <br /> for the AI Era
        </h1>
        <p style={{ fontSize: '1.5rem', opacity: 0.8, maxWidth: '800px', lineHeight: 1.6, color: '#94a3b8' }}>
          Bridging the gap between groundbreaking startups and established enterprises.
        </p>
      </section>

      {/* About Section */}
      <section style={{ padding: '4rem 0', borderTop: '1px solid var(--secondary)' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem', textAlign: 'center' }}>Our Expertise</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          <div style={{ padding: '2rem', background: 'linear-gradient(145deg, var(--secondary), #1e293b)', borderRadius: 'var(--border-radius)', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}>
            <h3 style={{ marginBottom: '1rem', color: 'var(--accent)' }}>Strategic Innovation</h3>
            <p style={{ lineHeight: 1.6, color: '#cbd5e1' }}>
              We help organizations navigate the complex landscape of AI adoption, ensuring that technology serves business goals effectively.
            </p>
          </div>
          <div style={{ padding: '2rem', background: 'linear-gradient(145deg, var(--secondary), #1e293b)', borderRadius: 'var(--border-radius)', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}>
            <h3 style={{ marginBottom: '1rem', color: 'var(--accent)' }}>Startup Integration</h3>
            <p style={{ lineHeight: 1.6, color: '#cbd5e1' }}>
              Facilitating partnerships between agile startups and large corporations to drive mutual growth and innovation.
            </p>
          </div>
          <div style={{ padding: '2rem', background: 'linear-gradient(145deg, var(--secondary), #1e293b)', borderRadius: 'var(--border-radius)', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}>
            <h3 style={{ marginBottom: '1rem', color: 'var(--accent)' }}>Organizational Transformation</h3>
            <p style={{ lineHeight: 1.6, color: '#cbd5e1' }}>
              Guiding teams through the cultural and operational shifts required to successfully implement AI solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Logos Section */}
      <section style={{ padding: '6rem 0', textAlign: 'center', borderTop: '1px solid var(--secondary)' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '4rem' }}>Trusted By</h2>
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          flexWrap: 'wrap',
          gap: '3rem',
          alignItems: 'center'
        }}>
          {clients.map((client) => (
            <div key={client} style={{
              fontSize: '1.4rem',
              fontWeight: 'bold',
              color: '#94a3b8',
              padding: '1.5rem 2.5rem',
              border: '1px solid rgba(255,255,255,0.05)',
              background: 'rgba(255,255,255,0.01)',
              borderRadius: '12px',
              minWidth: '200px',
              transition: 'all 0.3s ease'
            }}>
              {client}
            </div>
          ))}
        </div>
      </section>

      {/* Team Section */}
      <section style={{ padding: '6rem 0', borderTop: '1px solid var(--secondary)' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '4rem', textAlign: 'center' }}>Our Team</h2>
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          maxWidth: '800px',
          margin: '0 auto',
          textAlign: 'center'
        }}>
          <div style={{
            width: '180px',
            height: '180px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #cbd5e1, #64748b)',
            marginBottom: '2rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '3rem',
            color: '#0f172a',
            fontWeight: 'bold',
            overflow: 'hidden'
          }}>
            {/* Placeholder for Neta's image */}
            <span style={{ opacity: 0.5 }}>NS</span>
          </div>
          <h3 style={{ fontSize: '2rem', marginBottom: '0.5rem', color: 'var(--accent)' }}>Neta Snir</h3>
          <p style={{ fontSize: '1.1rem', color: '#94a3b8', marginBottom: '1.5rem' }}>Founder & Principal Consultant</p>
          <p style={{ lineHeight: 1.8, fontSize: '1.1rem', color: '#cbd5e1' }}>
            Neta Snir is an experienced NLP consultant specializing in supporting startups. Her expertise lies in building AI technologies from the ground up, leading all aspects of NLP and Data Science for early-stage companies, and helping entrepreneurs transform their innovative product visions into reality.
          </p>
        </div>
      </section>

    </div>
  );
}
