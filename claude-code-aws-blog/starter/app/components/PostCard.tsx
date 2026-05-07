import Link from 'next/link';
import { PostMetadata } from '../lib/posts';
import { withBasePath } from '../lib/basePath';
import ReadingTimeBadge from './ReadingTimeBadge';
import CommentCount from './CommentCount';

interface PostCardProps {
  post: PostMetadata;
}

export default function PostCard({ post }: PostCardProps) {
  return (
    <article className="post-card">
      <div className="post-card-header">
        <span className="category-badge">{post.category}</span>
      </div>

      <Link href={withBasePath(`/posts/${post.slug}`)} className="post-card-link">
        <h3 className="post-card-title">{post.title}</h3>
      </Link>

      <p className="post-card-excerpt">{post.excerpt}</p>

      <div className="post-card-meta">
        <time className="post-card-date">{post.date}</time>
        <span className="post-card-divider">•</span>
        <span className="post-card-author">{post.author}</span>
        <span className="post-card-divider">•</span>
        <ReadingTimeBadge minutes={post.readingTime} />
        <CommentCount postId={post.slug} />
      </div>

      <div className="post-card-tags">
        {post.tags.map(tag => (
          <span key={tag} className="tag-badge">{tag}</span>
        ))}
      </div>
    </article>
  );
}
