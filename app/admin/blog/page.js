import Link from 'next/link';
import { redirect } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { requireStudioAdmin } from '@/lib/supabase/admin';
import BlogPostActions from '@/components/BlogPostActions';

export const metadata = { title: 'Blog Management | NEOPAD STUDIO' };
export const dynamic = 'force-dynamic';

export default async function AdminBlogPage() {
  const auth = await requireStudioAdmin();
  if (auth.status === 'unconfigured' || auth.status === 'unauthenticated') redirect('/auth/login?next=/admin/blog');
  if (auth.status !== 'authorized') {
    return <div className="blog-shell"><Navbar /><main className="blog-admin-wrap"><div className="blog-container"><section className="blog-admin-note"><h1>Blog access unavailable</h1><p>{auth.reason || 'Administrator access could not be verified.'}</p><Link className="blog-admin-link secondary" href="/admin">Return to admin dashboard</Link></section></div></main><Footer /></div>;
  }

  const supabase = auth.supabase;
  const [posts, drafts, review, categories, authors, latestPosts] = await Promise.all([
    supabase.from('blog_posts').select('id', { count: 'exact', head: true }),
    supabase.from('blog_posts').select('id', { count: 'exact', head: true }).eq('status', 'draft'),
    supabase.from('blog_posts').select('id', { count: 'exact', head: true }).eq('status', 'in_review'),
    supabase.from('blog_categories').select('id', { count: 'exact', head: true }),
    supabase.from('blog_authors').select('id', { count: 'exact', head: true }),
    supabase.from('blog_posts').select('id,title,slug,status,created_at').order('created_at', { ascending: false }).limit(10),
  ]);
  const setupPending = [posts, drafts, review, categories, authors, latestPosts].some((result) => result.error);

  return (
    <div className="blog-shell">
      <Navbar />
      <main className="blog-admin-wrap">
        <div className="blog-container">
          <div className="blog-admin-head">
            <div>
              <p className="blog-kicker">NEOPAD STUDIO · ADMINISTRATION</p>
              <h1>Blog management</h1>
              <p className="blog-lead" style={{ color: '#686257' }}>Manage the studio journal without changing the existing client portal or business dashboard.</p>
            </div>
            <div className="blog-admin-actions">
              <Link className="blog-admin-link secondary" href="/admin">Main dashboard</Link>
              <Link className="blog-admin-link secondary" href="/blog">View public journal</Link>
              <Link className="blog-admin-link" href="/admin/blog/new">Write an article +</Link>
            </div>
          </div>
          {setupPending ? (
            <section className="blog-admin-note">
              <strong>Database setup is pending.</strong>
              <p>The blog tables are not available yet. The reviewed migration is in the repository, but it has not been run against Supabase. No database changes have been made.</p>
            </section>
          ) : (
            <>
              <div className="blog-admin-stats">
                <div className="blog-admin-stat"><span>All articles</span><strong>{posts.count ?? 0}</strong></div>
                <div className="blog-admin-stat"><span>Drafts</span><strong>{drafts.count ?? 0}</strong></div>
                <div className="blog-admin-stat"><span>Awaiting review</span><strong>{review.count ?? 0}</strong></div>
              </div>
              <div className="blog-admin-stats">
                <div className="blog-admin-stat"><span>Categories</span><strong>{categories.count ?? 0}</strong></div>
                <div className="blog-admin-stat"><span>Authors</span><strong>{authors.count ?? 0}</strong></div>
                <div className="blog-admin-stat"><span>Signed in as</span><strong style={{ fontSize: 15, overflowWrap: 'anywhere' }}>{auth.user.email}</strong></div>
              </div>
              <section className="blog-article-list" aria-label="Recent articles">
                {latestPosts.data?.length ? latestPosts.data.map((post) => (
                  <div className="blog-article-row" key={post.id}>
                    <div><h3>{post.title}</h3><p>/{post.slug} · {new Date(post.created_at).toLocaleDateString('en')}</p></div>
                    <div><span className="blog-status">{post.status.replace('_', ' ')}</span><BlogPostActions postId={post.id} status={post.status} /></div>
                  </div>
                )) : <div className="blog-admin-note">No articles yet. Start by creating your first draft.</div>}
              </section>
              <section className="blog-admin-note">
                <strong>Publishing workspace — foundation stage</strong>
                <p>The next implementation slice adds article creation, structured content editing, category and author management, and the review-to-publish workflow. Contributor invitations, moderated comments, scheduling, and analytics remain staged follow-up work.</p>
              </section>
            </>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
