# new-aws-post

Generate a new AWS-themed blog post with proper structure and frontmatter.

## Usage

```bash
/new-aws-post [topic] [category]
```

**Parameters:**
- `topic` (required): The blog post topic (e.g., "Lambda Deployment", "S3 Best Practices")
- `category` (optional): Post category (default: "Bedrock")

## Instructions

Create a new blog post file in `content/posts/` following these specifications:

### 1. Filename Format
- Format: `YYYY-MM-DD-topic-slug.mdx`
- Use today's date: 2026-05-07
- Convert topic to kebab-case slug (lowercase, hyphens for spaces)
- **CRITICAL**: File extension MUST be `.mdx` (not `.md`)

Example: "Lambda Deployment" → `2026-05-07-lambda-deployment.mdx`

### 2. Frontmatter Structure

```yaml
---
title: "[Derived from topic - make it descriptive and compelling]"
date: "2026-05-07"
author: "AWS Developer"
excerpt: "[2-3 sentence summary of the post - make it engaging]"
category: "[Category from parameter or 'Bedrock' as default]"
tags: ["AWS", "[topic-related]", "[topic-related]", "Claude Code"]
published: false
---
```

**Frontmatter Guidelines:**
- `title`: Transform topic into a clear, actionable title (e.g., "How to Deploy Lambda Functions with Claude Code")
- `excerpt`: Write a compelling 2-3 sentence summary
- `category`: Use parameter value or default to "Bedrock"
- `tags`: Always include "AWS" and "Claude Code", plus 2-3 topic-specific tags
- `published`: Always set to `false` for review

### 3. Content Structure

Generate a complete blog post with AWS-themed sections:

#### Introduction
- Hook readers with a real-world problem or use case
- Explain what they'll learn
- Why this matters for AWS development with Claude Code
- 2-3 paragraphs

#### Prerequisites
- List required AWS services/tools
- Required permissions or credentials
- Assumed knowledge level
- Use bullet points

#### Step-by-Step Guide
- Numbered steps with clear instructions
- Include code examples with proper syntax highlighting
- Use AWS service-specific terminology
- Add explanations for each step
- Include AWS CLI commands where relevant

#### Best Practices
- 4-6 best practices for the topic
- AWS Well-Architected Framework alignment
- Security considerations
- Cost optimization tips
- Use bullet points or numbered list

#### Common Pitfalls
- 3-5 common mistakes developers make
- How to avoid or fix each issue
- Real-world examples
- Use bullet points with explanations

#### Conclusion
- Recap key takeaways
- Next steps for readers
- Encourage experimentation
- 2-3 paragraphs

#### Further Reading
- 3-5 relevant links to:
  - AWS documentation
  - Claude Code documentation
  - Related blog posts (if applicable)
- Use markdown links

### 4. Writing Style

- **Tone**: Professional but approachable, like AWS documentation
- **Voice**: Second person ("you will", "you can")
- **Examples**: Use realistic AWS scenarios
- **Code blocks**: Always specify language for syntax highlighting
- **Commands**: Show both AWS CLI and Console approaches when applicable
- **Length**: Aim for 1000-1500 words

### 5. AWS Branding

- Use proper AWS service names (e.g., "Amazon S3", "AWS Lambda")
- Reference AWS regions appropriately
- Include security best practices
- Mention IAM permissions where relevant
- Use AWS Orange color references in examples: `#FF9900`

### 6. Code Examples

Use proper markdown code blocks with language specification:

\```typescript
// TypeScript example
\```

\```bash
# AWS CLI commands
\```

\```json
// JSON configuration
\```

## Output

After creating the file:
1. Show the full file path
2. Display a preview of the frontmatter
3. Confirm the file was created successfully
4. Remind the user to set `published: true` when ready to publish

## Example Usage

```bash
# Basic usage with topic only
/new-aws-post "Deploying Serverless APIs"

# With custom category
/new-aws-post "S3 Bucket Policies" "Security"

# Complex topic
/new-aws-post "Building Real-time Data Pipelines with Kinesis" "Data Engineering"
```

## Important Notes

- **File extension**: MUST be `.mdx` not `.md`
- **Date format**: Use ISO format YYYY-MM-DD
- **Published flag**: Always start with `false`
- **Content quality**: Generate complete, publication-ready content
- **AWS accuracy**: Ensure service names and concepts are technically correct
- **Parse arguments**: First argument is always the topic, second (if present) is category
