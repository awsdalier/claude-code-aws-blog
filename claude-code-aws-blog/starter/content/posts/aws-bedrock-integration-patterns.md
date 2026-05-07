---
title: "AWS Bedrock Integration Patterns with Claude Code"
date: "2025-10-18"
author: "Maria Rodriguez"
excerpt: "Explore different patterns for integrating Claude Code with AWS Bedrock in your applications and workflows."
category: "AWS"
tags: ["AWS", "Bedrock", "Integration"]
published: true
---

# AWS Bedrock Integration Patterns with Claude Code

AWS Bedrock provides multiple ways to integrate Claude's capabilities into your applications. Understanding these patterns helps you choose the right architecture for your use case.

## Pattern 1: Direct API Integration

The simplest pattern involves direct API calls to Bedrock from your application.

### Architecture

```
Your App -> AWS Bedrock API -> Claude Model
```

### Implementation

```typescript
import { BedrockClient, InvokeModelCommand } from '@aws-sdk/client-bedrock';

const client = new BedrockClient({ region: 'us-east-1' });

async function callClaude(prompt: string) {
  const command = new InvokeModelCommand({
    modelId: 'anthropic.claude-v2',
    body: JSON.stringify({
      prompt: `\\n\\nHuman: ${prompt}\\n\\nAssistant:`,
      max_tokens_to_sample: 1000,
    }),
  });
  
  const response = await client.send(command);
  return JSON.parse(response.body);
}
```

### When to Use

- Simple, synchronous AI features
- Low-latency requirements
- Direct control over model parameters
- Prototyping and experimentation

### Considerations

- Implement retry logic for transient failures
- Handle rate limiting gracefully
- Monitor token usage for cost control
- Cache responses when appropriate

## Pattern 2: Asynchronous Processing with SQS

For long-running or background AI tasks, use SQS to decouple requests from processing.

### Architecture

```
Your App -> SQS Queue -> Lambda -> Bedrock -> Results to S3/DB
```

### Implementation

```typescript
// Producer (API Gateway + Lambda)
import { SQSClient, SendMessageCommand } from '@aws-sdk/client-sqs';

export async function handler(event) {
  const sqs = new SQSClient();
  
  await sqs.send(new SendMessageCommand({
    QueueUrl: process.env.QUEUE_URL,
    MessageBody: JSON.stringify({
      prompt: event.body.prompt,
      userId: event.requestContext.authorizer.userId,
      requestId: crypto.randomUUID(),
    }),
  }));
  
  return { statusCode: 202, body: 'Processing started' };
}

// Consumer (Lambda triggered by SQS)
export async function processor(event) {
  for (const record of event.Records) {
    const request = JSON.parse(record.body);
    
    const result = await callClaude(request.prompt);
    
    await saveResults(request.requestId, result);
    await notifyUser(request.userId, request.requestId);
  }
}
```

### When to Use

- Batch processing of multiple requests
- Tasks taking >30 seconds
- Variable workload with traffic spikes
- Need for retry and dead-letter queues

## Pattern 3: Streaming with WebSockets

Provide real-time, token-by-token responses for interactive experiences.

### Architecture

```
Client <-> API Gateway WebSocket <-> Lambda <-> Bedrock Streaming
```

### Implementation

```typescript
import { BedrockRuntimeClient, InvokeModelWithResponseStreamCommand } from '@aws-sdk/client-bedrock-runtime';

export async function handler(event) {
  const client = new BedrockRuntimeClient({ region: 'us-east-1' });
  
  const command = new InvokeModelWithResponseStreamCommand({
    modelId: 'anthropic.claude-v2',
    body: JSON.stringify({
      prompt: event.prompt,
      max_tokens_to_sample: 2000,
    }),
  });
  
  const response = await client.send(command);
  
  // Stream tokens back to WebSocket
  for await (const chunk of response.body) {
    const parsed = JSON.parse(chunk.chunk.bytes);
    await sendToWebSocket(event.connectionId, parsed.completion);
  }
}
```

### When to Use

- Chat interfaces
- Real-time code generation
- Interactive debugging sessions
- User experience requires immediate feedback

## Pattern 4: Caching Layer with ElastiCache

Reduce costs and latency by caching common prompts and responses.

### Architecture

```
Your App -> ElastiCache (Redis) -> [Cache Miss] -> Bedrock
```

### Implementation

```typescript
import { createClient } from 'redis';

const redis = createClient({
  url: process.env.REDIS_URL,
});

async function getCachedResponse(prompt: string) {
  const cacheKey = `claude:${hashPrompt(prompt)}`;
  
  // Try cache first
  const cached = await redis.get(cacheKey);
  if (cached) {
    return JSON.parse(cached);
  }
  
  // Cache miss - call Bedrock
  const response = await callClaude(prompt);
  
  // Cache for 1 hour
  await redis.setEx(cacheKey, 3600, JSON.stringify(response));
  
  return response;
}
```

### When to Use

- Repeated queries (documentation, FAQs)
- High-traffic applications
- Cost-sensitive deployments
- Deterministic responses acceptable

### Cache Invalidation Strategies

- Time-based expiration (TTL)
- Event-driven invalidation
- Versioned cache keys
- Cache warming for predictable queries

## Pattern 5: Multi-Model Routing

Route different request types to appropriate models based on complexity and cost.

### Implementation

```typescript
function selectModel(request: Request): string {
  // Simple queries -> faster, cheaper model
  if (request.prompt.length < 100 && request.requiresReasoning === false) {
    return 'anthropic.claude-instant-v1';
  }
  
  // Complex reasoning -> most capable model
  if (request.requiresReasoning || request.prompt.length > 1000) {
    return 'anthropic.claude-v2';
  }
  
  // Default to balanced model
  return 'anthropic.claude-v2';
}

async function smartCall(request: Request) {
  const modelId = selectModel(request);
  return await callBedrockModel(modelId, request.prompt);
}
```

### When to Use

- Cost optimization is critical
- Varying query complexity
- Need to balance speed and capability
- A/B testing different models

## Pattern 6: Agent Architecture

Build autonomous agents that use Claude for decision-making.

### Architecture

```
Agent Controller -> Claude (Planning) -> Tool Execution -> Claude (Synthesis)
```

### Implementation

```typescript
class ClaudeAgent {
  async execute(task: string) {
    // Step 1: Plan with Claude
    const plan = await this.getPlan(task);
    
    // Step 2: Execute tools
    const results = [];
    for (const step of plan.steps) {
      const result = await this.executeTool(step.tool, step.params);
      results.push(result);
    }
    
    // Step 3: Synthesize results with Claude
    return await this.synthesize(task, results);
  }
  
  private async getPlan(task: string) {
    const prompt = `Break down this task into steps: ${task}`;
    return await callClaude(prompt);
  }
}
```

## Security Best Practices

Regardless of pattern, always implement:

### IAM Least Privilege

```json
{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Allow",
    "Action": ["bedrock:InvokeModel"],
    "Resource": "arn:aws:bedrock:*:*:model/anthropic.claude-*"
  }]
}
```

### Input Validation

```typescript
function validatePrompt(prompt: string): void {
  if (prompt.length > 100000) {
    throw new Error('Prompt too long');
  }
  
  // Check for injection attempts
  if (containsSuspiciousPatterns(prompt)) {
    throw new Error('Invalid prompt content');
  }
}
```

### Output Sanitization

```typescript
function sanitizeResponse(response: string): string {
  // Remove any potential code execution
  return response
    .replace(/<script>/g, '')
    .replace(/javascript:/g, '');
}
```

## Cost Optimization

### Token Management

```typescript
function estimateCost(tokens: number, model: string): number {
  const pricing = {
    'claude-v2': { input: 0.008, output: 0.024 },
    'claude-instant-v1': { input: 0.0008, output: 0.0024 },
  };
  
  return tokens * pricing[model].input / 1000;
}
```

### Request Batching

Combine multiple small requests when possible to reduce overhead.

## Monitoring and Observability

Implement comprehensive monitoring:

```typescript
import { CloudWatch } from '@aws-sdk/client-cloudwatch';

async function trackMetrics(request: Request, response: Response) {
  await cloudwatch.putMetricData({
    Namespace: 'ClaudeIntegration',
    MetricData: [
      {
        MetricName: 'TokensUsed',
        Value: response.tokensUsed,
        Unit: 'Count',
      },
      {
        MetricName: 'Latency',
        Value: response.duration,
        Unit: 'Milliseconds',
      },
    ],
  });
}
```

## Conclusion

Choosing the right integration pattern depends on your specific requirements around latency, cost, scalability, and user experience. Many production applications combine multiple patterns to handle different use cases optimally.

In upcoming posts, we'll dive deeper into implementing each pattern with production-ready code examples and performance benchmarks.
