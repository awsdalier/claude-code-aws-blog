export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-aws-orange-gradient text-white py-16 px-4 mb-16 rounded-xl mx-4 fade-in">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-5xl font-bold mb-6">
            Build AI-Powered Applications with Claude Code on AWS
          </h1>
          <p className="text-xl mb-6">
            Learn how to leverage Claude Code with AWS Bedrock to build intelligent applications. Discover integration patterns, MCP servers, CI/CD workflows, and industry best practices for AI-powered development.
          </p>
          <a href="#" className="btn bg-aws-dark text-white px-8 py-4 rounded-lg font-semibold inline-block">
            Explore AWS Bedrock
          </a>
        </div>
      </section>

      {/* Post List - Students will build this in Exercise 006 */}
      <div className="container mx-auto px-4">
        <section>
          <h2 className="text-2xl font-bold mb-6">Recent Posts</h2>
          <div className="text-aws-dark-gray">
            <p>Post list will be added in Exercise 006</p>
          </div>
        </section>
      </div>
    </div>
  );
}
