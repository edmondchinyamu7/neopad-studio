import { NextResponse } from 'next/server';
import { requireStudioAdmin } from '@/lib/supabase/admin';

function slugify(value) {
  return value
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 72);
}

export async function POST(request) {
  const auth = await requireStudioAdmin();
  if (auth.status !== 'authorized') {
    return NextResponse.json({ error: 'Administrator access is required.' }, { status: 403 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Please provide valid article data.' }, { status: 400 });
  }

  const title = typeof body.title === 'string' ? body.title.trim() : '';
  const excerpt = typeof body.excerpt === 'string' ? body.excerpt.trim() : '';
  const rawContent = typeof body.content === 'string' ? body.content.trim() : '';

  if (title.length < 4 || title.length > 180) {
    return NextResponse.json({ error: 'The title must be between 4 and 180 characters.' }, { status: 400 });
  }
  if (excerpt.length > 320) {
    return NextResponse.json({ error: 'The summary must be 320 characters or fewer.' }, { status: 400 });
  }
  if (rawContent.length < 20 || rawContent.length > 50000) {
    return NextResponse.json({ error: 'Article content must be between 20 and 50,000 characters.' }, { status: 400 });
  }

  const supabase = auth.supabase;
  const { data: existingAuthor, error: authorLookupError } = await supabase
    .from('blog_authors')
    .select('id')
    .eq('profile_id', auth.user.id)
    .maybeSingle();

  if (authorLookupError) {
    return NextResponse.json({ error: 'The blog database is not ready. Apply the reviewed blog migration first.' }, { status: 503 });
  }

  let authorId = existingAuthor?.id;
  if (!authorId) {
    const displayName = auth.profile?.full_name || auth.user.email?.split('@')[0] || 'NEOPAD STUDIO';
    const authorSlug = `${slugify(displayName) || 'neopad-studio'}-${auth.user.id.slice(0, 6)}`;
    const { data: author, error: authorCreateError } = await supabase
      .from('blog_authors')
      .insert({ profile_id: auth.user.id, display_name: displayName, slug: authorSlug, is_active: true })
      .select('id')
      .single();
    if (authorCreateError) {
      return NextResponse.json({ error: 'Could not prepare your author profile. Please try again.' }, { status: 500 });
    }
    authorId = author.id;
  }

  const slug = `${slugify(title) || 'article'}-${Date.now().toString(36)}`;
  const blocks = rawContent
    .split(/\n\s*\n/)
    .map((text) => text.trim())
    .filter(Boolean)
    .map((text) => ({ type: 'paragraph', text }));

  const { data: post, error } = await supabase
    .from('blog_posts')
    .insert({
      author_id: authorId,
      title,
      slug,
      excerpt: excerpt || null,
      content: { version: 1, blocks },
      status: 'draft',
    })
    .select('id,title,slug,status,created_at')
    .single();

  if (error) {
    return NextResponse.json({ error: 'Your draft could not be saved. Please check the blog database setup.' }, { status: 500 });
  }

  return NextResponse.json({ post }, { status: 201 });
}

export async function PATCH(request) {
  const auth = await requireStudioAdmin();
  if (auth.status !== 'authorized') {
    return NextResponse.json({ error: 'Administrator access is required.' }, { status: 403 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Please provide a valid publishing action.' }, { status: 400 });
  }

  const postId = typeof body.id === 'string' ? body.id : '';
  const action = typeof body.action === 'string' ? body.action : '';
  if (!postId || !['submit_for_review', 'publish', 'archive'].includes(action)) {
    return NextResponse.json({ error: 'The requested article action is not valid.' }, { status: 400 });
  }

  const supabase = auth.supabase;
  let update;
  if (action === 'submit_for_review') {
    update = { status: 'in_review' };
  } else if (action === 'publish') {
    update = { status: 'published', published_at: new Date().toISOString(), scheduled_at: null };
  } else {
    update = { status: 'archived' };
  }

  const { data, error } = await supabase
    .from('blog_posts')
    .update(update)
    .eq('id', postId)
    .select('id,title,slug,status,published_at')
    .single();

  if (error) {
    return NextResponse.json({ error: 'The article could not be updated. Check its current status and database setup.' }, { status: 400 });
  }

  return NextResponse.json({ post: data });
}
