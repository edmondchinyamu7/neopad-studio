'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function BlogPostActions({ postId, status }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function update(action) {
    setBusy(true);
    setError('');
    try {
      const response = await fetch('/api/admin/blog/posts', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: postId, action }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'The article could not be updated.');
      router.refresh();
    } catch (err) {
      setError(err.message || 'Please try again.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="blog-post-actions">
      {status === 'draft' ? <button type="button" disabled={busy} onClick={() => update('submit_for_review')}>Send to review</button> : null}
      {status === 'in_review' || status === 'draft' ? <button type="button" disabled={busy} onClick={() => update('publish')}>Publish</button> : null}
      {status === 'published' ? <button type="button" disabled={busy} onClick={() => update('archive')}>Archive</button> : null}
      {error ? <small role="alert">{error}</small> : null}
    </div>
  );
}
