import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { createClient } from '@/lib/supabase/server';
import './blog.css';

export const metadata = {
  title: 'Journal | NEOPAD STUDIO',
  description: 'Ideas, practical guidance, and perspectives on technology, creativity, and digital growth from NEOPAD STUDIO.',
};
export const dynamic = 'force-dynamic';

function formatDate(value) {
  if (!value) return 'Recently';
  return new Intl.DateTimeFormat('en', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(value));
}

export default async function BlogIndexPage() {
  const supabase = await createClient();
  let posts = [];
  let unavailable = false;

  if (supabase) {
    const { data, error } = await supabase
      .from('blog_posts')
      .select('id,title,slug,excerpt,cover_image_url,published_at,is_featured,category:blog_categories(name,slug),author:blog_authors(display_name,slug)')
      .eq('status', 'published')
      .lte('published_at', new Date().toISOString())
      .order('is_featured', { ascending: false })
      .order('published_at', { ascending: false })
      .limit(12);
    if (error) unavailable = true;
    else posts = data || [];
  } else {
    unavailable = true;
  }

  return (
    <div className="blog-shell">
      <Navbar />
      <header className="blog-hero">
        <div className="blog-container">
          <p className="blog-kicker">NEOPAD STUDIO · JOURNAL</p>
          <h1>Ideas worth <em>thinking about.</em></h1>
          <p className="blog-lead">Practical perspectives on technology, creativity, digital business, and the ideas shaping what comes next.</p>
        </div>
      </header>
      <main className="blog-main blog-container">
        <div className="blog-toolbar">
          <h2>Latest stories</h2>
          <span className="blog-count">{posts.length} {posts.length === 1 ? 'article' : 'articles'}</span>
        </div>
        {unavailable ? (
          <section className="blog-empty">
            <h2>The journal is being prepared</h2>
            <p>Our editorial space is under setup. The existing NEOPAD STUDIO services and client portal remain available while the blog foundation is prepared.</p>
          </section>
        ) : posts.length === 0 ? (
          <section className="blog-empty">
            <h2>New stories are on the way</h2>
            <p>There are no published articles yet. Check back soon for ideas, practical guides, and updates from the studio.</p>
          </section>
        ) : (
          <div className="blog-grid">
            {posts.map((post) => (
              <article className="blog-card" key={post.id}>
                {post.cover_image_url ? <img className="blog-card-image" src={post.cover_image_url} alt="" /> : <div className="blog-card-image-placeholder" aria-hidden="true">N.</div>}
                <div className="blog-card-body">
                  <div className="blog-meta">
                    {post.category?.name ? <span className="blog-category">{post.category.name}</span> : null}
                    <span>{formatDate(post.published_at)}</span>
                  </div>
                  <h3><Link href={`/blog/${post.slug}`}>{post.title}</Link></h3>
                  <p>{post.excerpt || 'Read the latest perspective from NEOPAD STUDIO.'}</p>
                  <span className="blog-read-link">Read article ↗</span>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
