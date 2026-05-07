# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a blog about using Claude Code with AWS Bedrock. The blog teaches developers how to use Claude Code for AWS development, with posts covering:

- **Bedrock Integration**: How to integrate Claude through AWS Bedrock into applications
- **MCP Servers**: Building and using Model Context Protocol servers for enhanced Claude Code capabilities
- **CI/CD Pipelines**: Automating AWS deployments with Claude Code assistance
- **Best Practices**: Patterns and techniques for effective AI-assisted AWS development

Built with Next.js 14 during the AWS Claude Code workshop, the blog itself demonstrates Claude Code workflows with AWS branding and design standards.

**Note**: While package.json specifies Next.js 14.2.22, the workshop materials reference Next.js 15/16 features. The codebase currently uses Next.js 14 App Router conventions.

## Design Requirements

### Core Principles
- **Primary Color**: AWS Orange (`#FF9900`) - Use for buttons, links, highlights, and primary accents
- **Secondary Color**: AWS Dark (`#232F3E`) - Use for headers, primary text, and dark backgrounds
- **Aesthetic**: Professional, technical design inspired by AWS documentation
- **Responsive**: Mobile-first design approach
- **Rendering**: Server-side rendering only (no client JavaScript) - use React Server Components

### Complete Color Palette
- **AWS Orange**: `#FF9900` - Primary accent color (buttons, links, highlights)
- **AWS Dark**: `#232F3E` - Primary text and dark backgrounds
- **AWS Blue**: `#146EB4` - Tertiary accent (links, information)
- **AWS Light Gray**: `#F2F3F3` - Light backgrounds and borders
- **AWS Dark Gray**: `#545B64` - Secondary text

### Typography
- **Body Text**: System sans-serif fonts
- **Code**: Fira Code or monospace fallback
- **Line Height**: 1.6 for body text, 1.2 for headings

### Responsive Breakpoints (Mobile-First)
- **Mobile**: < 768px (base styles, single column)
- **Tablet**: 768px - 1024px (2-column layouts)
- **Desktop**: > 1024px (3-column layouts, wider content)

## Key Files

### Essential Configuration Files

**@package.json** - Defines all project dependencies including Next.js 14, React 18, markdown processing libraries (gray-matter, react-markdown, remark-gfm), TypeScript, Tailwind CSS 4, and development tools (prettier, eslint). Also contains npm scripts for dev, build, and formatting.

**@next.config.js** - Next.js configuration with CloudFront proxy rewrites. Contains critical rewrite rule that maps `/proxy/3000/:path*` to `/:path*` for the workshop CloudFront environment. Also includes security headers (X-Frame-Options, X-Content-Type-Options).

**@app/layout.tsx** - Root layout component with inline CSS and AWS theme variables. Uses inline `<style>` tag to bypass MIME type issues with CloudFront proxy. Defines CSS custom properties for AWS colors and utility classes. Includes site metadata, footer, and semantic HTML structure.

### Core Application
- `app/page.tsx` - Home page with hero section and post list
- `app/globals.css` - Global styles and AWS theme variables
- `app/components/ReadingTimeBadge.tsx` - Reading time component for blog posts
- `app/lib/readingTime.ts` - Utility to calculate reading time from markdown

### Additional Configuration
- `.env` - Environment variables (AWS credentials, Bedrock config, site URLs)
- `tsconfig.json` - TypeScript configuration
- `eslint.config.mjs` - ESLint configuration
- `.prettierrc` - Prettier formatting rules

### Blog Content
- `content/posts/` - Blog post markdown files with frontmatter

## Development Workflow

### Running the Application
```bash
npm install        # Install dependencies
npm run dev        # Start development server (binds to 0.0.0.0:3000 for CloudFront access)
npm run build      # Build for production
npm run start      # Start production server
npm run lint       # Run ESLint
npm run format     # Format code with Prettier
```

**Important**: The dev server uses `--hostname 0.0.0.0` to be accessible through CloudFront proxy in the workshop environment.

### Code Style
- Use TypeScript for type safety with strict types
- Follow React Server Components pattern (Next.js 14 App Router)
- Use Tailwind CSS utility classes for all styling
- Keep components small and focused
- Add comments for complex logic

### Blog Component Guidelines
When creating blog components:
- **Always use TypeScript** with strict types
- **Always use Tailwind CSS** for styling (no custom CSS unless necessary)
- **Follow AWS color scheme** defined in Design Requirements section
- **Store blog posts** as MDX files in `/content/posts/` directory

## AWS Theme Usage

When building components, always reference the AWS color palette:

```typescript
// Example: AWS-themed button
<button className="bg-aws-orange hover:bg-aws-blue text-white px-6 py-3 rounded">
  Call to Action
</button>

// Example: AWS-themed heading
<h1 className="text-aws-dark font-bold text-4xl">
  Heading Text
</h1>
```

## CloudFront Proxy Architecture

### CRITICAL: How the Proxy Works

This project runs behind a CloudFront proxy with specific path-stripping behavior that affects navigation:

**Public URL Structure:**
```
https://{cloudfront-url}/proxy/3000/
```

**Path Stripping Behavior:**
- User visits: `https://{cloudfront-url}/proxy/3000/posts/slug`
- CloudFront strips prefix and forwards to Next.js as: `/posts/slug`
- Next.js receives requests WITHOUT the `/proxy/3000/` prefix
- Next.js routes are defined without the prefix (e.g., `app/posts/[slug]/page.tsx`)

**Navigation Requirements:**
- ALL `Link` components must output full paths: `/proxy/3000/posts/slug`
- Create and use a `withBasePath()` helper (in `app/lib/basePath.ts`) for all Link hrefs
- Example: `<Link href={withBasePath('/posts/slug')}>`
- The helper adds `/proxy/3000/` prefix to all internal navigation URLs
- **Note**: This helper file doesn't exist yet - create it when implementing navigation

**Configuration Approach:**
- ✅ DO use `next.config.js` rewrites for server-side routing
- ✅ DO use `withBasePath()` helper for all Link hrefs
- ❌ DO NOT use `basePath` in `next.config.js` (won't work with path stripping)
- ❌ DO NOT hardcode proxy path in route files

**Why This Approach:**
CloudFront strips the prefix before Next.js sees the request, so `basePath` doesn't work. Instead:
1. Server-side: Next.js routes handle requests at `/` and `/posts/[slug]`
2. Client-side: Links must include `/proxy/3000/` so browsers navigate to correct URLs
3. The `withBasePath()` helper bridges this gap

## CloudFront Proxy Setup

**Environment Details:**
- Local development: `http://localhost:3000`
- Workshop access: `https://{your-cloudfront-url}/proxy/3000/`
- Dev server binds to `0.0.0.0` for network accessibility
- Proxy rewrites configured in `next.config.js`
- Inline styles in layout bypass MIME type issues

## Blog Post Structure

Blog posts should use frontmatter with the following structure:

```markdown
---
title: "Post Title"
date: "2025-10-22"
author: "Author Name"
excerpt: "Brief description of the post"
category: "Category Name"
tags: ["tag1", "tag2"]
published: false
---

Post content here...
```

## Workshop Context

This project is built progressively through workshop exercises:
- **Exercise 004**: Context management with `/init` and memory mode
- **Exercise 005**: Visual development with screenshots and Plan Mode
- **Exercise 006**: Conversation control and component building
- **Exercise 007**: Custom commands for blog post generation
- **Exercise 008**: MCP servers for visual testing
- **Exercise 009**: GitHub integration and collaboration
- **Exercise 010-012**: Hooks for automation
- **Exercise 013**: Multiple hooks composition
- **Exercise 014**: Claude Code SDK integration

## Environment Variables

The `.env` file contains configuration templates for:
- **AWS/Bedrock**: AWS credentials, region, Bedrock model ID
- **Next.js**: Base path (`/proxy/3000`), site URL (CloudFront domain)
- **Blog**: Posts per page, draft mode enablement
- **Optional**: Analytics (Google Analytics), newsletter/contact APIs

Most variables are commented out by default. Uncomment and configure as needed for specific workshop exercises.

## Common Tasks

### Adding a New Blog Post
Create markdown files in `content/posts/` with proper frontmatter. A custom `/new-aws-post` command will be built in Exercise 007 to automate this.

### Testing Visual Changes
Use Playwright MCP server (Exercise 008) to capture screenshots and verify responsive design across breakpoints.

### Git Workflow
- Make frequent commits with descriptive messages
- Use branches for features
- Let Claude help with commit messages and PR creation

## Hooks Implementation

### Critical Details for Creating Hooks

**JSON Structure Received by Hooks:** Hooks receive JSON via stdin with this
structure:

```json
{
  "session_id": "...",
  "tool_name": "Read",
  "tool_input": {
    "file_path": "/path/to/file"
  },
  "hook_event_name": "PreToolUse",
  "cwd": "/project/path"
}
```

**Key Implementation Details:**

- **Extract file path**: Use `.tool_input.file_path` when parsing the JSON
- **Read input**: Use `cat` to read JSON from stdin in bash scripts
- **Exit codes**:
  - Exit code `0` = Allow operation to proceed
  - Exit code `2` = Block operation (stderr message shown to Claude)
  - Other codes = Show error to user but continue
- **Configuration file**: Place hooks configuration in `.claude/settings.json`
- **Script location**: Place hook scripts in the `hooks/` directory
- **Matcher patterns**: Use `"Read|Grep"` to match both Read and Grep tools
- **Command format**: Simple format works best: `"bash hooks/script_name.sh"`
- **Make executable**: Remember to `chmod +x` hook scripts

**Example Configuration Structure:**

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Read|Grep",
        "hooks": [
          {
            "type": "command",
            "command": "bash hooks/your_hook_script.sh"
          }
        ]
      }
    ]
  }
}
```

### Environment Variables

Available in hook commands:

- `$CLAUDE_PROJECT_DIR`: Project root directory
- `$CLAUDE_EDITED_FILE`: File that was edited/written (for Edit/Write tools)
- `$CLAUDE_TOOL_NAME`: Name of the tool that triggered the hook


## Notes for Claude

When working on this project:
- Always maintain the AWS color scheme
- Ensure responsive design works on all breakpoints
- Use semantic HTML elements
- Keep accessibility in mind
- Test on both light and dark color schemes
- Add comments for complex logic
- Follow Next.js 15 App Router conventions
- Use React Server Components by default
- Only use "use client" when necessary (interactivity, hooks)

## Architecture Notes

### Markdown Processing
- Uses `gray-matter` to parse frontmatter from markdown files
- `react-markdown` with `remark-gfm` renders markdown content with GitHub-flavored extensions
- Reading time calculated with custom utility in `app/lib/readingTime.ts`

### Component Patterns
- Server Components by default (no "use client" unless needed)
- Client Components only for interactivity (future: dark mode toggle, comment forms)
- Tailwind utility classes for styling (AWS theme colors defined in `globals.css`)
- TypeScript for type safety across all components

## Memory Mode Instructions

Custom project preferences can be added here in Exercise 004.
