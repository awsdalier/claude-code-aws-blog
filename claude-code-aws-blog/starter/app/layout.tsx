import type { Metadata } from "next";
import "./globals.css";
import Header from "./components/Header";

export const metadata: Metadata = {
  title: "AWS Claude Code Blog",
  description: "A blog about building AI-powered applications with Claude Code on AWS",
  keywords: ["AWS", "Claude Code", "AI", "Machine Learning", "Bedrock", "Development"],
  authors: [{ name: "AWS Workshop" }],
  openGraph: {
    title: "AWS Claude Code Blog",
    description: "Learn to build AI-powered applications with Claude Code on AWS",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <style dangerouslySetInnerHTML={{
          __html: `
            /* AWS Theme Variables - Inline to bypass MIME type issues with CloudFront proxy */
            :root {
              --aws-orange: #FF9900;
              --aws-dark: #232F3E;
              --aws-blue: #146EB4;
              --aws-light-gray: #F2F3F3;
              --aws-dark-gray: #545B64;
            }

            * { box-sizing: border-box; margin: 0; padding: 0; }

            body {
              font-family: ui-sans-serif, system-ui, sans-serif;
              background: #ffffff;
              color: #232F3E;
              line-height: 1.6;
              min-height: 100vh;
              display: flex;
              flex-direction: column;
            }

            .bg-aws-orange { background-color: var(--aws-orange); }
            .bg-aws-dark { background-color: var(--aws-dark); }
            .bg-aws-blue { background-color: var(--aws-blue); }
            .bg-aws-orange-gradient {
              background: linear-gradient(135deg, #FF9900 0%, #FFB84D 100%);
            }
            .text-white { color: white; }
            .text-aws-dark-gray { color: var(--aws-dark-gray); }
            .text-aws-light-gray { color: var(--aws-light-gray); }

            .container { max-width: 1200px; margin: 0 auto; }
            .mx-auto { margin-left: auto; margin-right: auto; }
            .px-4 { padding-left: 1rem; padding-right: 1rem; }
            .py-16 { padding-top: 4rem; padding-bottom: 4rem; }
            .py-6 { padding-top: 1.5rem; padding-bottom: 1.5rem; }
            .py-4 { padding-top: 1rem; padding-bottom: 1rem; }
            .px-8 { padding-left: 2rem; padding-right: 2rem; }
            .p-12 { padding: 3rem; }
            .mb-16 { margin-bottom: 4rem; }
            .mb-6 { margin-bottom: 1.5rem; }
            .mb-4 { margin-bottom: 1rem; }
            .mt-auto { margin-top: auto; }
            .mt-16 { margin-top: 4rem; }

            .text-center { text-align: center; }
            .text-5xl { font-size: 3rem; line-height: 1.2; }
            .text-4xl { font-size: 2.25rem; line-height: 2.5rem; }
            .text-2xl { font-size: 1.5rem; line-height: 2rem; }
            .text-xl { font-size: 1.25rem; line-height: 1.75rem; }
            .text-lg { font-size: 1.125rem; line-height: 1.75rem; }
            .text-sm { font-size: 0.875rem; line-height: 1.25rem; }
            .font-bold { font-weight: 700; }
            .font-semibold { font-weight: 600; }

            .rounded-lg { border-radius: 0.5rem; }
            .rounded-xl { border-radius: 1rem; }
            .flex-1 { flex: 1 1 0%; }
            .inline-block { display: inline-block; }
            .max-w-4xl { max-width: 56rem; }

            button, .btn {
              cursor: pointer;
              border: none;
              transition: all 0.3s ease;
              display: inline-block;
              text-decoration: none;
              font-weight: 600;
              box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
            }

            button:hover, .btn:hover {
              transform: translateY(-2px);
              box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            }

            button:hover.bg-aws-dark, .btn:hover.bg-aws-dark {
              background-color: var(--aws-blue);
            }

            .btn.bg-aws-dark:hover {
              background-color: var(--aws-blue);
            }

            /* Fade-in animation */
            @keyframes fadeIn {
              from {
                opacity: 0;
                transform: translateY(20px);
              }
              to {
                opacity: 1;
                transform: translateY(0);
              }
            }

            .fade-in {
              animation: fadeIn 0.8s ease-out forwards;
            }

            /* Responsive typography for mobile */
            @media (max-width: 767px) {
              .text-5xl { font-size: 2rem; line-height: 1.2; }
              .text-xl { font-size: 1rem; line-height: 1.5; }
            }

            /* Responsive spacing for mobile */
            @media (max-width: 767px) {
              .py-16 { padding-top: 2.5rem; padding-bottom: 2.5rem; }
              .px-8 { padding-left: 1.5rem; padding-right: 1.5rem; }
              .mb-6 { margin-bottom: 1rem; }
            }

            /* Post Grid */
            .post-grid {
              display: grid;
              grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
              gap: 2rem;
              margin-top: 2rem;
            }

            @media (max-width: 767px) {
              .post-grid {
                grid-template-columns: 1fr;
                gap: 1.5rem;
              }
            }

            /* Post Card */
            .post-card {
              background: white;
              border: 2px solid var(--aws-light-gray);
              border-radius: 0.75rem;
              padding: 2rem;
              transition: all 0.3s ease;
              display: flex;
              flex-direction: column;
              gap: 1rem;
              box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
            }

            .post-card:hover {
              box-shadow: 0 8px 24px rgba(255, 153, 0, 0.15);
              border-color: var(--aws-orange);
              transform: translateY(-4px);
            }

            .post-card-header {
              display: flex;
              align-items: center;
            }

            .category-badge {
              background: linear-gradient(135deg, #FF9900 0%, #FFB84D 100%);
              color: white;
              font-size: 0.75rem;
              font-weight: 700;
              text-transform: uppercase;
              padding: 0.375rem 1rem;
              border-radius: 0.375rem;
              letter-spacing: 0.05em;
              box-shadow: 0 2px 4px rgba(255, 153, 0, 0.2);
            }

            .post-card-link {
              text-decoration: none;
              color: var(--aws-dark);
            }

            .post-card-title {
              font-size: 1.375rem;
              font-weight: 700;
              line-height: 1.4;
              margin: 0;
              color: var(--aws-dark);
              transition: color 0.2s ease;
            }

            .post-card-link:hover .post-card-title {
              color: var(--aws-orange);
            }

            .post-card-excerpt {
              font-size: 0.9375rem;
              line-height: 1.7;
              color: var(--aws-dark-gray);
              margin: 0;
            }

            .post-card-meta {
              display: flex;
              align-items: center;
              gap: 0.5rem;
              font-size: 0.8125rem;
              color: var(--aws-dark-gray);
              padding-top: 0.5rem;
              border-top: 1px solid var(--aws-light-gray);
            }

            .post-card-date {
              font-weight: 600;
              color: var(--aws-blue);
            }

            .post-card-divider {
              color: var(--aws-light-gray);
            }

            .post-card-author {
              font-weight: 600;
            }

            /* Reading Time Badge */
            .reading-time-badge {
              display: inline-flex;
              align-items: center;
              gap: 0.375rem;
              padding: 0.375rem 0.875rem;
              border-radius: 0.375rem;
              font-size: 0.8125rem;
              font-weight: 600;
              background: linear-gradient(135deg, #FF9900 0%, #FFB84D 100%);
              color: white;
              box-shadow: 0 2px 4px rgba(255, 153, 0, 0.2);
              white-space: nowrap;
            }

            .reading-icon {
              width: 1rem;
              height: 1rem;
              stroke-width: 2;
              flex-shrink: 0;
            }

            .post-card-tags {
              display: flex;
              flex-wrap: wrap;
              gap: 0.5rem;
            }

            .tag-badge {
              background-color: var(--aws-light-gray);
              color: var(--aws-dark-gray);
              font-size: 0.75rem;
              padding: 0.375rem 0.75rem;
              border-radius: 0.375rem;
              font-weight: 600;
              transition: all 0.2s ease;
            }

            .tag-badge:hover {
              background-color: var(--aws-dark-gray);
              color: white;
            }

            /* Post Article Page */
            .post-article {
              max-width: 800px;
              margin: 0 auto;
              padding: 2rem 1rem;
            }

            .post-header {
              margin-bottom: 2rem;
              padding-bottom: 2rem;
              border-bottom: 2px solid var(--aws-light-gray);
            }

            .post-title {
              font-size: 2.5rem;
              font-weight: 700;
              line-height: 1.2;
              color: var(--aws-dark);
              margin-bottom: 1rem;
            }

            .post-meta {
              display: flex;
              align-items: center;
              gap: 1rem;
              font-size: 0.875rem;
              color: var(--aws-dark-gray);
              margin-bottom: 1rem;
            }

            .post-content {
              font-size: 1rem;
              line-height: 1.8;
              color: var(--aws-dark);
            }

            .post-content h1,
            .post-content h2,
            .post-content h3 {
              color: var(--aws-dark);
              margin-top: 2rem;
              margin-bottom: 1rem;
              font-weight: 700;
            }

            .post-content h1 { font-size: 2rem; }
            .post-content h2 { font-size: 1.75rem; }
            .post-content h3 { font-size: 1.5rem; }

            .post-content p {
              margin-bottom: 1.5rem;
            }

            .post-content ul,
            .post-content ol {
              margin-bottom: 1.5rem;
              padding-left: 2rem;
            }

            .post-content li {
              margin-bottom: 0.5rem;
            }

            .post-content code {
              background-color: var(--aws-light-gray);
              padding: 0.125rem 0.375rem;
              border-radius: 0.25rem;
              font-family: 'Fira Code', monospace;
              font-size: 0.875em;
            }

            .post-content pre {
              background-color: var(--aws-dark);
              color: var(--aws-light-gray);
              padding: 1.5rem;
              border-radius: 0.5rem;
              overflow-x: auto;
              margin-bottom: 1.5rem;
            }

            .post-content pre code {
              background-color: transparent;
              padding: 0;
              color: inherit;
            }

            .post-content a {
              color: var(--aws-blue);
              text-decoration: underline;
            }

            .post-content a:hover {
              color: var(--aws-orange);
            }

            .post-content blockquote {
              border-left: 4px solid var(--aws-orange);
              padding-left: 1.5rem;
              margin: 1.5rem 0;
              color: var(--aws-dark-gray);
              font-style: italic;
            }

            .back-link {
              display: inline-block;
              color: var(--aws-blue);
              text-decoration: none;
              font-weight: 600;
              margin-bottom: 2rem;
              transition: color 0.2s ease;
            }

            .back-link:hover {
              color: var(--aws-orange);
            }

            @media (max-width: 767px) {
              .post-title {
                font-size: 1.75rem;
              }

              .post-content h1 { font-size: 1.5rem; }
              .post-content h2 { font-size: 1.25rem; }
              .post-content h3 { font-size: 1.125rem; }

              .post-meta {
                flex-direction: column;
                align-items: flex-start;
                gap: 0.5rem;
              }
            }

            /* Header Navigation */
            .site-header {
              background: linear-gradient(180deg, #232F3E 0%, #1a2332 100%);
              border-bottom: 4px solid var(--aws-orange);
              padding: 1.25rem 0;
              position: sticky;
              top: 0;
              z-index: 100;
              box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            }

            .header-content {
              display: flex;
              justify-content: space-between;
              align-items: center;
            }

            .logo-link {
              text-decoration: none;
            }

            .logo {
              display: flex;
              align-items: center;
              gap: 0.75rem;
            }

            .logo-aws {
              background: linear-gradient(135deg, #FF9900 0%, #FFB84D 100%);
              color: white;
              font-size: 1.25rem;
              font-weight: 700;
              padding: 0.5rem 1rem;
              border-radius: 0.375rem;
              letter-spacing: 0.05em;
              box-shadow: 0 2px 8px rgba(255, 153, 0, 0.3);
            }

            .logo-divider {
              color: var(--aws-orange);
              font-size: 1.5rem;
              font-weight: 300;
            }

            .logo-text {
              color: white;
              font-size: 1.125rem;
              font-weight: 600;
            }

            .nav-menu {
              display: flex;
              align-items: center;
              gap: 2rem;
            }

            .nav-link {
              color: white;
              text-decoration: none;
              font-weight: 500;
              font-size: 1rem;
              transition: color 0.2s ease;
              position: relative;
            }

            .nav-link:hover {
              color: var(--aws-orange);
            }

            .nav-link::after {
              content: '';
              position: absolute;
              bottom: -0.25rem;
              left: 0;
              width: 0;
              height: 2px;
              background-color: var(--aws-orange);
              transition: width 0.3s ease;
            }

            .nav-link:hover::after {
              width: 100%;
            }

            @media (max-width: 767px) {
              .logo-text {
                display: none;
              }

              .logo-divider {
                display: none;
              }

              .nav-menu {
                gap: 1rem;
              }

              .nav-link {
                font-size: 0.875rem;
              }
            }
          `
        }} />
      </head>
      <body className="antialiased min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <footer className="bg-aws-dark text-aws-light-gray py-6 mt-auto">
          <div className="container mx-auto px-4 text-center">
            <p className="text-sm">
              Built with Claude Code on AWS | Workshop Exercise
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
