import Link from 'next/link';
import { redirect } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BlogPostEditor from '@/components/BlogPostEditor';
import { requireStudioAdmin } from '@/lib/supabase/admin';

export const metadata = { title: 'Write an Article | NEOPAD STUDIO' };
export const dynamic = 'force-dynamic';

export default async function NewBlogPostPage() {
  const auth = await requireStudioAdmin();
  if (auth.status === 'unconfigured' || auth.status === 'unauthenticated') redirect('/auth/login?next=/admin/blog/new');
  if (auth.status !== 'authorized') {
    return <div className="blog-shell"><Navbar /><main className="blog-admin-wrap"><div className="blog-container"><section className="blog-admin-note"><h1>Blog access unavailable</h1><p>{auth.reason || 'Administrator access could not be verified.'}</p><Link className="blog-admin-link secondary" href="/admin">Return to admin dashboard</Link></section></div></main><Footer /></div>;
  }

  return (
    <div className="blog-shell">
      <Navbar />
      <main className="blog-admin-wrap">
        <div className="blog-container">
          <Link className="blog-back" href="/admin/blog">← Back to blog management</Link>
          <div className="blog-admin-head">
            <div>
              <p className="blog-kicker">EDITORIAL WORKSPACE</p>
              <h1>Write a new article</h1>
              <p className="blog-lead" style={{ color: '#686257' }}>Start with a draft. It will not appear publicly until it is reviewed and published.</p>
            </div>
          </div>
          <BlogPostEditor />
        </div>
      </main>
      <Footer />
    </div>
  );
}
