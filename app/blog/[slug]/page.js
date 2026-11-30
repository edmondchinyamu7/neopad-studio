import Link from 'next/link';
import { notFound } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { createClient } from '@/lib/supabase/server';
import '../blog.css';

export const dynamic = 'force-dynamic';

async function getPost(slug) {
  const supabase = await createClient();
  if (!supabase) return null;
  const { data, error } = await supabase
    .from('blog_posts')
    .select('id,title,slug,excerpt,content,cover_image_url,published_at,seo_title,seo_description,category:blog_categories(name,slug),author:blog_authors(display_name,slug,bio)')
    .eq('slug', slug)
    .eq('status', 'published')
    .lte('published_at', new Date().toISOString())
    .maybeSingle();
  if (error) return null;
  return data;
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return { title: 'Article not found | NEOPAD STUDIO' };
  return {
    title: post.seo_title || `${post.title} | NEOPAD STUDIO`,
    description: post.seo_description || post.excerpt || 'Read the latest from NEOPAD STUDIO.',
  };
}

function ContentBlocks({ content }) {
  const blocks = Array.isArray(content?.blocks) ? content.blocks : [];
  return (
    <div className="blog-content">
      {blocks.map((block, index) => {
        const key = block.id || `${block.type || 'block'}-${index}`;
        if (block.type === 'heading') {
          const Tag = block.level === 3 ? 'h3' : 'h2';
          return <Tag key={key}>{block.text}</Tag>;
        }
        if (block.type === 'quote') return <blockquote key={key}>{block.text}</blockquote>;
        if (block.type === 'list') {
          const Tag = block.ordered ? 'ol' : 'ul';
          return <Tag key={key}>{(Array.isArray(block.items) ? block.items : []).map((item, i) => <li key={i}>{item}</li>)}</Tag>;
        }
        return <p key={key}>{block.text}</p>;
      })}
    </div>
  );
}

export default async function BlogArticlePage({ params }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  return (
    <div className="blog-shell">
      <Navbar />
      <main className="blog-article">
        <Link href="/blog" className="blog-back">← Back to the journal</Link>
        <div className="blog-meta">
          {post.category?.name ? <span className="blog-category">{post.category.name}</span> : null}
          <span>{new Intl.DateTimeFormat('en', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(post.published_at))}</span>
          {post.author?.display_name ? <span>By {post.author.display_name}</span> : null}
        </div>
        <h1>{post.title}</h1>
        {post.excerpt ? <p className="blog-article-excerpt">{post.excerpt}</p> : null}
        {post.cover_image_url ? <img className="blog-article-cover" src={post.cover_image_url} alt="" /> : null}
        <ContentBlocks content={post.content} />
        <div style={{ marginTop:: 48, paddingTop: 24, borderTop: '1px solid #e9e4d8' }}>
          <Link href="/blog" className="blog-back">Explore more stories →</Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
