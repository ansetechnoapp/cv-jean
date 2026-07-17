import { getCvById, type Cv, type CvSection } from '@/lib/api';
import { getCvApiBaseUrl } from '@/lib/api-base-url';
import Link from 'next/link';
import { CvActions } from './actions';

function SectionCard({ section }: { section: CvSection }) {
  const typeLabels: Record<string, string> = {
    education: 'Formation',
    experience: 'Experience',
    skills: 'Competences',
    languages: 'Langues',
    certifications: 'Certifications',
    projects: 'Projets',
    hobbies: 'Loisirs',
  };

  return (
    <div className="bg-[var(--card)] rounded-lg border border-[var(--border)] p-4">
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-medium text-sm text-[var(--primary)]">
          {typeLabels[section.type] || section.type}
        </h3>
        <span className="text-xs text-[var(--text-muted)]">#{section.sortOrder}</span>
      </div>
      <div className="text-sm text-[var(--text-muted)]">
        {section.type === 'experience' && (
          <p>{(section as any).jobTitle} — {(section as any).company}</p>
        )}
        {section.type === 'education' && (
          <p>{(section as any).degree} — {(section as any).institution}</p>
        )}
        {section.type === 'skills' && (
          <p>{(section as any).name} ({(section as any).level}%)</p>
        )}
        {section.type === 'languages' && (
          <p>{(section as any).language} — {(section as any).proficiency}</p>
        )}
        {section.type === 'certifications' && (
          <p>{(section as any).name} — {(section as any).issuer}</p>
        )}
        {section.type === 'projects' && (
          <p>{(section as any).name}</p>
        )}
        {section.type === 'hobbies' && (
          <p>{(section as any).name}</p>
        )}
      </div>
    </div>
  );
}

export default async function CvDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  let cv: Cv | null = null;
  let error: string | null = null;

  try {
    cv = await getCvById(Number(id));
  } catch (e) {
    error = e instanceof Error ? e.message : 'CV introuvable';
  }

  if (error || !cv) {
    return (
      <div className="text-center py-16">
        <p className="text-red-600 mb-4">{error || 'CV introuvable'}</p>
        <Link href="/" className="text-[var(--primary)] hover:underline">
          Retour
        </Link>
      </div>
    );
  }

  const sections = cv.sections || [];
  const info = cv.personalInfo;

  return (
    <div>
      <Link href="/" className="text-sm text-[var(--text-muted)] hover:text-[var(--text)] mb-6 inline-block">
        &larr; Retour aux CVs
      </Link>

      <div className="bg-[var(--card)] rounded-xl border border-[var(--border)] p-8 mb-6">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold">{cv.title}</h1>
            {info?.fullName && (
              <p className="text-lg text-[var(--text-muted)] mt-1">{info.fullName}</p>
            )}
          </div>
          <CvActions cvId={cv.id} isPublished={!!cv.publicToken} publicToken={cv.publicToken} />
        </div>

        {info && (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 text-sm">
            {info.email && (
              <div>
                <span className="text-[var(--text-muted)]">Email:</span>{' '}
                <a href={`mailto:${info.email}`} className="text-[var(--primary)]">{info.email}</a>
              </div>
            )}
            {info.phone && (
              <div>
                <span className="text-[var(--text-muted)]">Tel:</span> {info.phone}
              </div>
            )}
            {info.location && (
              <div>
                <span className="text-[var(--text-muted)]">Lieu:</span> {info.location}
              </div>
            )}
            {info.linkedin && (
              <div>
                <span className="text-[var(--text-muted)]">LinkedIn:</span>{' '}
                <a href={info.linkedin} className="text-[var(--primary)]" target="_blank">Profil</a>
              </div>
            )}
            {info.github && (
              <div>
                <span className="text-[var(--text-muted)]">GitHub:</span>{' '}
                <a href={info.github} className="text-[var(--primary)]" target="_blank">Profil</a>
              </div>
            )}
            {info.website && (
              <div>
                <span className="text-[var(--text-muted)]">Site:</span>{' '}
                <a href={info.website} className="text-[var(--primary)]" target="_blank">{info.website}</a>
              </div>
            )}
          </div>
        )}

        {info?.summary && (
          <p className="mt-4 text-sm text-[var(--text-muted)] leading-relaxed border-t border-[var(--border)] pt-4">
            {info.summary}
          </p>
        )}
      </div>

      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Sections ({sections.length})</h2>
        </div>

        {sections.length === 0 ? (
          <p className="text-sm text-[var(--text-muted)] text-center py-8">
            Aucune section ajoutee. Gerez les sections depuis le dashboard ZodBack.
          </p>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {sections.map((s) => (
              <SectionCard key={s.id} section={s} />
            ))}
          </div>
        )}
      </div>

      {cv.publicToken && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <p className="text-sm text-green-700">
            Ce CV est public. Lien de partage :{' '}
            <a
              href={`${getCvApiBaseUrl()}/api/cv/v1/public/${cv.publicToken}/html`}
              className="underline font-mono"
              target="_blank"
            >
              Voir le CV public
            </a>
          </p>
        </div>
      )}
    </div>
  );
}
