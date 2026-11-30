'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function BlogPostEditor() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  async function saveDraft(event) {
    event.preventDefault();
    setSaving(true);
    setMessage('');
    try {
      const response = await fetch('/api/admin/blog/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, excerpt, content }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'The draft could not be saved.');
      setMessage('Draft saved. Opening your blog workspace…');
      router.push('/admin/blog');
      router.refresh();
    } catch (error) {
      setMessage(error.message || 'Something went wrong. Please try again.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="blog-editor" onSubmit={saveDraft}>
      <label className="blog-field">
        <span>Article title</span>
        <input value={title} onChange={(event) => setTitle(event.target.value)} maxLength={180} minLength={4} required placeholder="Give your article a clear title" />
      </label>
      <label className="blog-field">
        <span>Short summary <small>Optional · up to 320 characters</small></span>
        <textarea value={excerpt} onChange={(event) => setExcerpt(event.target.value)} maxLength={320} rows={3} placeholder="A short introduction that helps readers understand the article." />
      </label>
      <label className="blog-field">
        <span>Article content</span>
        <textarea value={content} onChange={(event) => setContent(event.target.value)} minLength={20} maxLength={50000} rows={16} required placeholder="Write your article here. Leave a blank line between paragraphs." />
        <small>For this first editor release, blank lines separate paragraphs. Drafts remain private until an administrator publishes them.</small>
      </label>
      {message ? <p className="blog-editor-message" role="status">{message}</p> : null}
      <div className="blog-editor-actions">
        <button type="button" className="blog-admin-link secondary" onClick={() => router.push('/admin/blog')}>Cancel</button>
        <button type="submit" className="blog-admin-link" disabled={saving}>{saving ? 'Saving…' : 'Save draft'}</button>
      </div>
    </form>
  );
}
