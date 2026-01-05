import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "C-Square-Consulting",
  description: "Strategic Consulting for the AI Era",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <nav style={{ padding: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <img src="/logo.jpg" alt="C-Square Logo" style={{ height: '50px', borderRadius: '4px' }} />
            {/* <span style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--foreground)' }}>C-Square</span> */}
          </div>
          <div style={{ display: 'flex', gap: '2rem' }}>
            <a href="/" style={{ fontWeight: 500 }}>Home</a>
            <a href="/events" style={{ fontWeight: 500 }}>Events</a>
          </div>
        </nav>
        <main style={{ minHeight: '80vh' }}>
          {children}
        </main>
        <footer style={{ textAlign: 'center', padding: '4rem 2rem', opacity: 0.6, fontSize: '0.9rem', borderTop: '1px solid var(--secondary)' }}>
          <div style={{ marginBottom: '1rem' }}>
            <img src="/logo.jpg" alt="C-Square Logo" style={{ height: '40px', opacity: 0.8 }} />
          </div>
          &copy; {new Date().getFullYear()} C-Square-Consulting. All rights reserved.
        </footer>
      </body>
    </html>
  );
}
