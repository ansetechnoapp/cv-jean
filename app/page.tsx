import { getCvs, type Cv } from '@/lib/api';
import Link from 'next/link';

function StatusBadge({ status }: { status: string }) {
  const colors: Record<string, string> = {
    draft: 'bg-gray-100 text-gray-700',
    published: 'bg-green-100 text-green-700',
    archived: 'bg-yellow-100 text-yellow-700',
  };
  return (
    <span className={`text-xs px-2 py-0.5 rounded-full ${colors[status] || colors.draft}`}>
      {status}
    </span>
  );
}

function CvCard({ cv }: { cv: Cv }) {
  const name = cv.personalInfo?.fullName || cv.title;
  const email = cv.personalInfo?.email;
  const location = cv.personalInfo?.location;

  return (
    <Link
      href={`/cv/${cv.id}`}
      className="block bg-[var(--card)] rounded-xl border border-[var(--border)] p-6 hover:shadow-md transition"
    >
      <div className="flex items-start justify-between mb-3">
        <h2 className="text-lg font-semibold">{cv.title}</h2>
        <StatusBadge status={cv.status} />
      </div>
      {name && <p className="text-sm text-[var(--text-muted)]">{name}</p>}
      <div className="flex gap-4 mt-3 text-xs text-[var(--text-muted)]">
        {email && <span>{email}</span>}
        {location && <span>{location}</span>}
      </div>
      {cv.publicToken && (
        <p className="mt-3 text-xs text-[var(--success)]">
          Publié
        </p>
      )}
    </Link>
  );
}

export default async function HomePage() {
  let cvs: Cv[] = [];
  let error: string | null = null;

  try {
    cvs = await getCvs();
  } catch (e) {
    error = e instanceof Error ? e.message : 'Erreur de chargement';
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold">Mes CVs</h1>
          <p className="text-[var(--text-muted)] text-sm mt-1">
            Gérez vos CVs professionnels
          </p>
        </div>
        <span className="text-sm text-[var(--text-muted)]">
          {cvs.length} CV{cvs.length !== 1 ? 's' : ''}
        </span>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg p-4 mb-6">
          {error}
        </div>
      )}

      {cvs.length === 0 && !error ? (
        <div className="text-center py-16">
          <p className="text-[var(--text-muted)] mb-4">Aucun CV pour le moment</p>
          <Link
            href="/cv/create"
            className="inline-block bg-[var(--primary)] text-white px-6 py-2 rounded-lg hover:bg-[var(--primary-dark)] transition"
          >
            Créer mon premier CV
          </Link>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {cvs.map((cv) => (
            <CvCard key={cv.id} cv={cv} />
          ))}
        </div>
      )}
    </div>
  );
}
