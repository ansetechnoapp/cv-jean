import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Jean Pierre — CV',
  description: 'CV professionnel de Jean Pierre',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <header className="border-b border-[var(--border)] bg-[var(--card)]">
          <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
            <a href="/" className="text-xl font-bold text-[var(--primary)]">
              Jean Pierre
            </a>
            <nav className="flex gap-4 text-sm">
              <a href="/" className="text-[var(--text-muted)] hover:text-[var(--text)]">
                Mes CVs
              </a>
              <a href="/cv/create" className="bg-[var(--primary)] text-white px-4 py-1.5 rounded-lg hover:bg-[var(--primary-dark)] transition">
                Nouveau CV
              </a>
            </nav>
          </div>
        </header>
        <main className="max-w-5xl mx-auto px-6 py-8">
          {children}
        </main>
        <footer className="border-t border-[var(--border)] mt-16">
          <div className="max-w-5xl mx-auto px-6 py-6 text-center text-sm text-[var(--text-muted)]">
            Propulsé par <a href="https://zoddev.site" className="text-[var(--primary)] hover:underline">ZodBack</a>
          </div>
        </footer>
      </body>
    </html>
  );
}
