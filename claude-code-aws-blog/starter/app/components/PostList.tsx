import { PostMetadata } from '../lib/posts';
import PostCard from './PostCard';

interface PostListProps {
  posts: PostMetadata[];
}

export default function PostList({ posts }: PostListProps) {
  if (posts.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-aws-dark-gray text-lg">No posts found.</p>
      </div>
    );
  }

  return (
    <div className="post-grid">
      {posts.map(post => (
        <PostCard key={post.slug} post={post} />
      ))}
    </div>
  );
}
