'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export function CvActions({ cvId, isPublished, publicToken }: { cvId: number; isPublished: boolean; publicToken?: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState<string | null>(null);

  async function handlePublish() {
    setLoading('publish');
    try {
      await fetch(`/api/cv/${cvId}/publish`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isPublic: !isPublished }),
      });
      router.refresh();
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Erreur');
    } finally {
      setLoading(null);
    }
  }

  async function handleDuplicate() {
    setLoading('duplicate');
    try {
      const res = await fetch(`/api/cv/${cvId}/duplicate`, { method: 'POST' });
      const data = await res.json();
      router.push(`/cv/${data.id}`);
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Erreur');
    } finally {
      setLoading(null);
    }
  }

  async function handleDelete() {
    if (!confirm('Supprimer ce CV ?')) return;
    setLoading('delete');
    try {
      await fetch(`/api/cv/${cvId}`, { method: 'DELETE' });
      router.push('/');
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Erreur');
    } finally {
      setLoading(null);
    }
  }

  return (
    <div className="flex gap-2">
      <button
        onClick={handlePublish}
        disabled={loading === 'publish'}
        className={`px-3 py-1.5 rounded-lg text-xs transition ${
          isPublished
            ? 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200'
            : 'bg-green-100 text-green-700 hover:bg-green-200'
        }`}
      >
        {loading === 'publish' ? '...' : isPublished ? 'Depublier' : 'Publier'}
      </button>
      <button
        onClick={handleDuplicate}
        disabled={loading === 'duplicate'}
        className="px-3 py-1.5 rounded-lg text-xs bg-blue-100 text-blue-700 hover:bg-blue-200 transition"
      >
        {loading === 'duplicate' ? '...' : 'Dupliquer'}
      </button>
      <button
        onClick={handleDelete}
        disabled={loading === 'delete'}
        className="px-3 py-1.5 rounded-lg text-xs bg-red-100 text-red-700 hover:bg-red-200 transition"
      >
        {loading === 'delete' ? '...' : 'Supprimer'}
      </button>
    </div>
  );
}
