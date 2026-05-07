import { notFound } from 'next/navigation';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { getAllPosts, getPostBySlug } from '../../lib/posts';
import { withBasePath } from '../../lib/basePath';
import ReadingTimeBadge from '../../components/ReadingTimeBadge';
import Comments from '../../components/Comments';

interface PostPageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map(post => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: PostPageProps) {
  const post = getPostBySlug(params.slug);

  if (!post) {
    return {
      title: 'Post Not Found',
    };
  }

  return {
    title: `${post.title} | AWS Claude Code Blog`,
    description: post.excerpt,
    authors: [{ name: post.author }],
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.date,
      authors: [post.author],
      tags: post.tags,
    },
  };
}

export default function PostPage({ params }: PostPageProps) {
  const post = getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="post-article">
      <Link href={withBasePath('/')} className="back-link">
        ← Back to All Posts
      </Link>

      <header className="post-header">
        <div className="mb-4">
          <span className="category-badge">{post.category}</span>
        </div>

        <h1 className="post-title">{post.title}</h1>

        <div className="post-meta">
          <time>{post.date}</time>
          <span>•</span>
          <span>by {post.author}</span>
          <span>•</span>
          <ReadingTimeBadge minutes={post.readingTime} />
        </div>

        <div className="post-card-tags">
          {post.tags.map(tag => (
            <span key={tag} className="tag-badge">{tag}</span>
          ))}
        </div>
      </header>

      <div className="post-content">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>
          {post.content}
        </ReactMarkdown>
      </div>

      <Comments postId={post.slug} />

      <div className="mt-16">
        <Link href={withBasePath('/')} className="back-link">
          ← Back to All Posts
        </Link>
      </div>
    </div>
  );
}
