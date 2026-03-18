'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function CreateCvPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const form = new FormData(e.currentTarget);

    const body = {
      title: form.get('title') as string,
      personalInfo: {
        fullName: form.get('fullName') as string,
        email: form.get('email') as string,
        phone: form.get('phone') as string,
        location: form.get('location') as string,
        summary: form.get('summary') as string,
        linkedin: form.get('linkedin') as string,
        github: form.get('github') as string,
        website: form.get('website') as string,
      },
    };

    try {
      const res = await fetch('/api/cv', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || `Erreur ${res.status}`);
      }

      const cv = await res.json();
      router.push(`/cv/${cv.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Nouveau CV</h1>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg p-4 mb-6">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-[var(--card)] rounded-xl border border-[var(--border)] p-6 space-y-4">
          <h2 className="font-semibold text-lg">Informations du CV</h2>

          <div>
            <label className="block text-sm font-medium mb-1">Titre du CV *</label>
            <input
              name="title"
              required
              placeholder="ex: Développeur Full Stack"
              className="w-full px-3 py-2 border border-[var(--border)] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
            />
          </div>
        </div>

        <div className="bg-[var(--card)] rounded-xl border border-[var(--border)] p-6 space-y-4">
          <h2 className="font-semibold text-lg">Informations personnelles</h2>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium mb-1">Nom complet</label>
              <input
                name="fullName"
                defaultValue="Jean Pierre"
                className="w-full px-3 py-2 border border-[var(--border)] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <input
                name="email"
                type="email"
                defaultValue="jeanpierre@zoddev.site"
                className="w-full px-3 py-2 border border-[var(--border)] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Telephone</label>
              <input
                name="phone"
                placeholder="+33 6 12 34 56 78"
                className="w-full px-3 py-2 border border-[var(--border)] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Localisation</label>
              <input
                name="location"
                placeholder="Paris, France"
                className="w-full px-3 py-2 border border-[var(--border)] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Resume professionnel</label>
            <textarea
              name="summary"
              rows={3}
              placeholder="Bref resume de votre profil..."
              className="w-full px-3 py-2 border border-[var(--border)] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-sm font-medium mb-1">LinkedIn</label>
              <input
                name="linkedin"
                placeholder="linkedin.com/in/..."
                className="w-full px-3 py-2 border border-[var(--border)] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">GitHub</label>
              <input
                name="github"
                placeholder="github.com/..."
                className="w-full px-3 py-2 border border-[var(--border)] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Site web</label>
              <input
                name="website"
                placeholder="monsite.com"
                className="w-full px-3 py-2 border border-[var(--border)] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
              />
            </div>
          </div>
        </div>

        <div className="flex gap-3 justify-end">
          <a
            href="/"
            className="px-4 py-2 border border-[var(--border)] rounded-lg text-sm hover:bg-gray-50 transition"
          >
            Annuler
          </a>
          <button
            type="submit"
            disabled={loading}
            className="bg-[var(--primary)] text-white px-6 py-2 rounded-lg text-sm hover:bg-[var(--primary-dark)] transition disabled:opacity-50"
          >
            {loading ? 'Creation...' : 'Creer le CV'}
          </button>
        </div>
      </form>
    </div>
  );
}
