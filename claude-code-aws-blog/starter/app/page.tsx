import { getAllPosts } from './lib/posts';
import PostList from './components/PostList';

export default function Home() {
  const posts = getAllPosts();

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-aws-orange-gradient text-white py-16 px-4 mb-16 fade-in" style={{boxShadow: '0 8px 24px rgba(255, 153, 0, 0.2)'}}>
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-5xl font-bold mb-6" style={{textShadow: '0 2px 8px rgba(0, 0, 0, 0.1)'}}>
            Build AI-Powered Applications with Claude Code on AWS
          </h1>
          <p className="text-xl mb-6" style={{opacity: '0.95'}}>
            Learn how to leverage Claude Code with AWS Bedrock to build intelligent applications. Discover integration patterns, MCP servers, CI/CD workflows, and industry best practices for AI-powered development.
          </p>
          <a href="#" className="btn bg-aws-dark text-white px-8 py-4 rounded-lg font-semibold inline-block">
            Explore AWS Bedrock
          </a>
        </div>
      </section>

      {/* Post List */}
      <div className="container mx-auto px-4">
        <section>
          <h2 className="text-4xl font-bold mb-6" style={{color: 'var(--aws-dark)'}}>Recent Posts</h2>
          <PostList posts={posts} />
        </section>
      </div>
    </div>
  );
}
