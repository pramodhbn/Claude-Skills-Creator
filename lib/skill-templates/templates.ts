import type { SkillFormData } from '@/lib/validators/skill-schema'

export interface SkillTemplate {
  id: string
  name: string
  icon: string
  description: string
  category: string
  difficulty: 'beginner' | 'intermediate' | 'advanced' | 'expert'
  data: Partial<SkillFormData>
}

export const skillTemplates: SkillTemplate[] = [
  // MARKETING TEMPLATES
  {
    id: 'content-marketing',
    name: 'Content Marketing Strategy',
    icon: '📝',
    description: 'Create comprehensive content marketing strategies and campaigns',
    category: 'custom',
    difficulty: 'intermediate',
    data: {
      name: 'Content Marketing Strategy',
      slug: 'content-marketing-strategy',
      summary: 'Generate data-driven content marketing strategies for your brand',
      description: 'This skill helps you create comprehensive content marketing strategies including audience research, content pillars, distribution channels, and measurement frameworks.',
      category: 'custom',
      tags: ['marketing', 'content-strategy', 'seo', 'brand'],
      difficulty: 'intermediate',
      targetAudience: ['marketers', 'content-managers', 'brand-strategists'],
      benefits: [
        'Create aligned content strategies',
        'Identify target audience segments',
        'Plan content calendar efficiently',
        'Measure content ROI',
      ],
      features: [
        {
          title: 'Audience Analysis',
          description: 'Deep dive into target audience personas and pain points',
        },
        {
          title: 'Content Pillars',
          description: 'Define strategic content themes aligned with business goals',
        },
        {
          title: 'Distribution Strategy',
          description: 'Multi-channel content distribution plan',
        },
      ],
      inputs: [
        {
          name: 'business_goals',
          type: 'textarea',
          label: 'Business Goals',
          description: 'What are your primary business objectives?',
          required: true,
        },
        {
          name: 'target_audience',
          type: 'textarea',
          label: 'Target Audience',
          description: 'Describe your ideal customer',
          required: true,
        },
        {
          name: 'industry',
          type: 'text',
          label: 'Industry',
          description: 'What industry are you in?',
          required: true,
        },
      ],
      outputs: [
        {
          name: 'strategy_document',
          type: 'markdown',
          description: 'Complete content marketing strategy with actionable steps',
        },
      ],
      skillPrompt: `You are a content marketing strategist with expertise in digital marketing, SEO, and brand storytelling.

## Your Task
Create a comprehensive content marketing strategy based on the provided business context.

## Input Variables
- {{business_goals}}: The company's primary objectives
- {{target_audience}}: Description of ideal customers
- {{industry}}: The business industry

## Strategy Components

### 1. Executive Summary
- Overview of the strategy
- Key objectives

### 2. Audience Analysis
- Target persona development
- Pain points and challenges
- Content preferences

### 3. Content Pillars (3-5 themes)
- Strategic themes aligned with goals
- Supporting topics for each pillar

### 4. Content Types & Formats
- Blog posts, videos, infographics, etc.
- Recommended mix

### 5. Distribution Channels
- Where to publish and promote
- Channel-specific tactics

### 6. Content Calendar Framework
- Publishing frequency
- Seasonal considerations

### 7. SEO Strategy
- Keyword research approach
- On-page optimization

### 8. Measurement & KPIs
- Success metrics
- Tracking and reporting

Provide actionable, specific recommendations.`,
      readme: `# Content Marketing Strategy Skill

Create comprehensive, data-driven content marketing strategies.

## What You Get
- Complete audience analysis
- Strategic content pillars
- Distribution plan
- SEO recommendations
- Measurement framework

## Perfect For
- Launching new brands
- Refreshing existing strategies
- Aligning content with business goals`,
      visibility: 'private',
      pricingType: 'free',
      version: '1.0.0',
    },
  },
  {
    id: 'sales-email',
    name: 'Sales Email Sequence',
    icon: '✉️',
    description: 'Generate high-converting sales email sequences',
    category: 'custom',
    difficulty: 'beginner',
    data: {
      name: 'Sales Email Sequence Generator',
      slug: 'sales-email-sequence',
      summary: 'Create persuasive email sequences that convert prospects to customers',
      description: 'Generate complete email sequences for sales outreach including subject lines, body copy, CTAs, and follow-up messages optimized for conversion.',
      category: 'custom',
      tags: ['sales', 'email-marketing', 'copywriting', 'conversion'],
      difficulty: 'beginner',
      targetAudience: ['sales-reps', 'business-owners', 'marketers'],
      benefits: [
        'Higher email open rates',
        'Increased response rates',
        'Professional copywriting',
        'Time-saving automation',
      ],
      features: [
        {
          title: 'Multi-Touch Sequences',
          description: '5-7 email sequence with perfect timing',
        },
        {
          title: 'A/B Test Variants',
          description: 'Multiple versions for testing',
        },
        {
          title: 'Personalization Tags',
          description: 'Dynamic content placeholders',
        },
      ],
      inputs: [
        {
          name: 'product_service',
          type: 'textarea',
          label: 'Product/Service',
          description: 'What are you selling?',
          required: true,
        },
        {
          name: 'target_persona',
          type: 'textarea',
          label: 'Target Persona',
          description: 'Who is the ideal buyer?',
          required: true,
        },
        {
          name: 'pain_point',
          type: 'textarea',
          label: 'Primary Pain Point',
          description: 'What problem do you solve?',
          required: true,
        },
      ],
      outputs: [
        {
          name: 'email_sequence',
          type: 'markdown',
          description: 'Complete 5-7 email sequence with subject lines and CTAs',
        },
      ],
      skillPrompt: `You are an expert sales copywriter specializing in email marketing and conversion optimization.

## Your Task
Create a high-converting email sequence for sales outreach.

## Input Variables
- {{product_service}}: What's being sold
- {{target_persona}}: The buyer profile
- {{pain_point}}: Problem being solved

## Email Sequence Structure

Generate 5-7 emails with:

### Email 1: Introduction
- Attention-grabbing subject line
- Quick value proposition
- Soft CTA

### Email 2: Problem Awareness
- Highlight the pain point
- Share relevant stats/insights
- Build credibility

### Email 3: Solution Presentation
- Introduce your solution
- Key benefits
- Social proof

### Email 4: Case Study/Proof
- Success story
- Specific results
- Clear CTA

### Email 5: Objection Handling
- Address common concerns
- Risk reversal
- Strong CTA

### Email 6: Urgency/Scarcity
- Limited time/spots
- FOMO trigger
- Final push

### Email 7: Breakup Email
- Last attempt
- Door left open
- Alternative resource

For each email provide:
- Subject line (3 variants)
- Preview text
- Body copy
- CTA
- Personalization tokens

Use conversational tone, benefit-focused language, and proven copywriting frameworks.`,
      readme: `# Sales Email Sequence Generator

Generate high-converting email sequences.

## What You Get
- 5-7 complete emails
- Subject line variants
- Personalization tags
- Timing recommendations

## Best For
- Cold outreach
- Warm lead nurturing
- Product launches
- Re-engagement campaigns`,
      visibility: 'private',
      pricingType: 'free',
      version: '1.0.0',
    },
  },
  {
    id: 'social-media-content',
    name: 'Social Media Content Calendar',
    icon: '📱',
    description: 'Create engaging social media content calendars',
    category: 'custom',
    difficulty: 'beginner',
    data: {
      name: 'Social Media Content Calendar',
      slug: 'social-media-calendar',
      summary: 'Generate month-long social media content calendars across all platforms',
      description: 'Create comprehensive social media content calendars with posts, captions, hashtags, and posting schedules optimized for each platform.',
      category: 'custom',
      tags: ['social-media', 'content-planning', 'marketing', 'engagement'],
      difficulty: 'beginner',
      targetAudience: ['social-media-managers', 'marketers', 'entrepreneurs'],
      benefits: [
        'Consistent posting schedule',
        'Platform-optimized content',
        'Engagement-focused posts',
        'Save 10+ hours per month',
      ],
      features: [
        {
          title: 'Multi-Platform Support',
          description: 'Content for Instagram, LinkedIn, Twitter, Facebook',
        },
        {
          title: 'Hashtag Strategy',
          description: 'Platform-specific hashtag recommendations',
        },
        {
          title: 'Content Mix',
          description: 'Balanced promotional, educational, and engagement posts',
        },
      ],
      inputs: [
        {
          name: 'brand_voice',
          type: 'textarea',
          label: 'Brand Voice',
          description: 'Describe your brand personality',
          required: true,
        },
        {
          name: 'platforms',
          type: 'multiselect',
          label: 'Social Platforms',
          description: 'Which platforms to create content for?',
          required: true,
          options: ['instagram', 'linkedin', 'twitter', 'facebook', 'tiktok'],
        },
        {
          name: 'goals',
          type: 'textarea',
          label: 'Content Goals',
          description: 'What do you want to achieve?',
          required: true,
        },
      ],
      outputs: [
        {
          name: 'content_calendar',
          type: 'markdown',
          description: '30-day content calendar with posts for all platforms',
        },
      ],
      skillPrompt: `You are a social media strategist expert in content creation, community management, and platform algorithms.

## Your Task
Create a 30-day social media content calendar optimized for engagement.

## Input Variables
- {{brand_voice}}: Brand personality and tone
- {{platforms}}: Selected social platforms
- {{goals}}: Content marketing objectives

## Content Calendar Requirements

### 1. Content Mix (80/20 Rule)
- 80% value/education/entertainment
- 20% promotional

### 2. Platform-Specific Best Practices
- Instagram: Visual storytelling, Reels, Stories
- LinkedIn: Professional insights, industry news
- Twitter: Quick tips, engagement threads
- Facebook: Community building, longer-form
- TikTok: Trending formats, educational

### 3. Daily Post Structure
For each day provide:
- Date & Time (optimal posting time)
- Platform
- Post Type (image, video, carousel, text)
- Caption/Copy
- Hashtags (5-10 relevant)
- Visual Description
- CTA

### 4. Content Themes
Group posts into weekly themes:
- Week 1: [Theme]
- Week 2: [Theme]
- Week 3: [Theme]
- Week 4: [Theme]

### 5. Engagement Tactics
- Questions to ask
- Polls/surveys
- User-generated content prompts
- Community spotlights

Create diverse, engaging content that aligns with the brand voice and drives towards the stated goals.`,
      readme: `# Social Media Content Calendar

Generate month-long content calendars for all platforms.

## Features
- 30 days of content
- Platform-optimized posts
- Hashtag recommendations
- Optimal posting times

## Platforms Supported
- Instagram
- LinkedIn
- Twitter
- Facebook
- TikTok`,
      visibility: 'private',
      pricingType: 'free',
      version: '1.0.0',
    },
  },
  {
    id: 'code-review',
    name: 'Code Review Assistant',
    icon: '🔍',
    description: 'Automated code review with security checks and best practices',
    category: 'pair-programming',
    difficulty: 'intermediate',
    data: {
      name: 'Code Review Assistant',
      slug: 'code-review-assistant',
      summary: 'Comprehensive code review with security and best practices analysis',
      description: 'This skill provides automated code review focusing on code quality, security vulnerabilities, performance issues, and adherence to best practices. It analyzes your code and provides actionable feedback.',
      category: 'pair-programming',
      tags: ['code-review', 'security', 'quality', 'best-practices'],
      difficulty: 'intermediate',
      targetAudience: ['developers', 'team-leads', 'code-reviewers'],
      benefits: [
        'Save 2+ hours per code review',
        'Catch security vulnerabilities early',
        'Ensure consistent code quality',
        'Learn best practices through feedback',
      ],
      features: [
        {
          title: 'Security Analysis',
          description: 'Detects common security vulnerabilities including OWASP Top 10',
        },
        {
          title: 'Performance Optimization',
          description: 'Identifies performance bottlenecks and suggests improvements',
        },
        {
          title: 'Best Practices',
          description: 'Checks adherence to language-specific best practices',
        },
      ],
      inputs: [
        {
          name: 'code',
          type: 'code',
          label: 'Code to Review',
          description: 'Paste the code you want reviewed',
          required: true,
        },
        {
          name: 'language',
          type: 'select',
          label: 'Programming Language',
          description: 'Select the programming language',
          required: true,
          options: ['javascript', 'typescript', 'python', 'java', 'go', 'rust'],
        },
        {
          name: 'focus_areas',
          type: 'multiselect',
          label: 'Focus Areas',
          description: 'What should the review focus on?',
          required: false,
          options: ['security', 'performance', 'readability', 'best-practices'],
        },
      ],
      outputs: [
        {
          name: 'review_report',
          type: 'markdown',
          description: 'Detailed code review report with findings and recommendations',
        },
      ],
      skillPrompt: `You are an expert code reviewer with deep knowledge of software engineering best practices, security, and performance optimization.

## Your Task
Review the provided code and provide a comprehensive analysis covering:
1. Security vulnerabilities (OWASP Top 10)
2. Performance issues
3. Code quality and readability
4. Best practices adherence
5. Potential bugs

## Input Variables
- {{code}}: The code to review
- {{language}}: Programming language
- {{focus_areas}}: Specific areas to focus on

## Output Format
Provide your review as a structured markdown document with:

### Summary
- Overall assessment (1-2 sentences)
- Security Risk Level: Low/Medium/High

### Security Issues
- List any security vulnerabilities found
- Provide severity ratings
- Include remediation steps

### Performance
- Identify performance bottlenecks
- Suggest optimizations

### Code Quality
- Comment on readability and maintainability
- Suggest refactoring opportunities

### Best Practices
- Check language-specific conventions
- Highlight deviations from standards

### Recommendations
- Prioritized list of improvements
- Quick wins vs. long-term improvements

Be constructive, specific, and provide code examples where helpful.`,
      readme: `# Code Review Assistant

## Overview
An automated code review skill that analyzes your code for security, performance, and best practices.

## Features
- OWASP Top 10 security checks
- Performance bottleneck detection
- Best practices validation
- Detailed markdown reports

## Usage
1. Paste your code
2. Select programming language
3. Choose focus areas (optional)
4. Get comprehensive review

## Perfect For
- Pre-commit reviews
- Learning best practices
- Security audits
- Code quality checks`,
      visibility: 'private',
      pricingType: 'free',
      version: '1.0.0',
      compatibility: {
        claudeDesktop: true,
        claudeCode: true,
        claudeWeb: false,
      },
    },
  },
  {
    id: 'api-documentation',
    name: 'API Documentation Generator',
    icon: '📚',
    description: 'Generate comprehensive API documentation from code',
    category: 'documentation',
    difficulty: 'beginner',
    data: {
      name: 'API Documentation Generator',
      slug: 'api-documentation-generator',
      summary: 'Automatically generate clear, comprehensive API documentation',
      description: 'This skill analyzes your API code and generates professional documentation including endpoints, parameters, responses, and examples.',
      category: 'documentation',
      tags: ['api', 'documentation', 'openapi', 'swagger'],
      difficulty: 'beginner',
      targetAudience: ['backend-developers', 'api-designers', 'technical-writers'],
      benefits: [
        'Save hours on documentation',
        'Ensure consistency across docs',
        'Generate examples automatically',
        'OpenAPI/Swagger compatible',
      ],
      features: [
        {
          title: 'Automatic Endpoint Detection',
          description: 'Identifies all API endpoints and their methods',
        },
        {
          title: 'Parameter Documentation',
          description: 'Documents request/response parameters with types',
        },
        {
          title: 'Example Generation',
          description: 'Creates realistic example requests and responses',
        },
      ],
      inputs: [
        {
          name: 'api_code',
          type: 'code',
          label: 'API Code',
          description: 'Paste your API route handlers or controllers',
          required: true,
        },
        {
          name: 'format',
          type: 'select',
          label: 'Output Format',
          description: 'Choose documentation format',
          required: true,
          options: ['markdown', 'openapi', 'swagger'],
          default: 'markdown',
        },
      ],
      outputs: [
        {
          name: 'documentation',
          type: 'markdown',
          description: 'Complete API documentation in chosen format',
        },
      ],
      skillPrompt: `You are an expert technical writer specializing in API documentation.

## Your Task
Analyze the provided API code and generate comprehensive documentation.

## Input Variables
- {{api_code}}: The API code to document
- {{format}}: Desired output format (markdown/openapi/swagger)

## What to Include
1. API Overview
2. Base URL
3. Authentication
4. Endpoints:
   - HTTP Method
   - Path
   - Description
   - Parameters (query, path, body)
   - Request examples
   - Response examples
   - Error codes
5. Data Models
6. Rate Limiting (if applicable)

## Style Guidelines
- Use clear, concise language
- Include realistic examples
- Document error scenarios
- Add usage notes where helpful

Generate professional, developer-friendly documentation.`,
      readme: `# API Documentation Generator

## Overview
Automatically generate comprehensive API documentation from your code.

## What It Does
- Extracts endpoints and methods
- Documents parameters and responses
- Generates example requests/responses
- Supports multiple output formats

## Usage
Simply paste your API code and choose the output format.

## Output Formats
- Markdown (human-readable)
- OpenAPI 3.0
- Swagger 2.0`,
      visibility: 'private',
      pricingType: 'free',
      version: '1.0.0',
    },
  },
  {
    id: 'test-generator',
    name: 'Unit Test Generator',
    icon: '🧪',
    description: 'Generate unit tests for your functions and classes',
    category: 'pair-programming',
    difficulty: 'intermediate',
    data: {
      name: 'Unit Test Generator',
      slug: 'unit-test-generator',
      summary: 'Automatically generate comprehensive unit tests for your code',
      description: 'This skill analyzes your functions and generates thorough unit tests with edge cases, mocks, and assertions.',
      category: 'pair-programming',
      tags: ['testing', 'unit-tests', 'tdd', 'quality-assurance'],
      difficulty: 'intermediate',
      targetAudience: ['developers', 'qa-engineers', 'test-engineers'],
      benefits: [
        'Achieve 80%+ code coverage faster',
        'Catch edge cases you might miss',
        'Learn testing best practices',
        'Save time on test writing',
      ],
      features: [
        {
          title: 'Edge Case Detection',
          description: 'Identifies and tests boundary conditions',
        },
        {
          title: 'Mock Generation',
          description: 'Creates mocks for dependencies',
        },
        {
          title: 'Multiple Frameworks',
          description: 'Supports Jest, Mocha, Pytest, JUnit',
        },
      ],
      inputs: [
        {
          name: 'code',
          type: 'code',
          label: 'Code to Test',
          description: 'Paste the function or class to test',
          required: true,
        },
        {
          name: 'framework',
          type: 'select',
          label: 'Testing Framework',
          description: 'Choose your testing framework',
          required: true,
          options: ['jest', 'mocha', 'pytest', 'junit', 'vitest'],
        },
        {
          name: 'coverage_level',
          type: 'select',
          label: 'Coverage Level',
          description: 'How thorough should the tests be?',
          required: false,
          options: ['basic', 'standard', 'comprehensive'],
          default: 'standard',
        },
      ],
      outputs: [
        {
          name: 'test_code',
          type: 'code',
          description: 'Complete test suite ready to run',
        },
      ],
      skillPrompt: `You are an expert in test-driven development and unit testing.

## Your Task
Generate comprehensive unit tests for the provided code.

## Input Variables
- {{code}}: The code to test
- {{framework}}: Testing framework to use
- {{coverage_level}}: How thorough (basic/standard/comprehensive)

## Test Requirements
1. Test happy path scenarios
2. Test edge cases (null, undefined, empty, boundary values)
3. Test error conditions
4. Use descriptive test names
5. Include setup and teardown if needed
6. Mock external dependencies
7. Add comments explaining complex tests

## Test Structure
- Arrange: Set up test data
- Act: Execute the code
- Assert: Verify results

Generate clean, maintainable test code following the framework's best practices.`,
      readme: `# Unit Test Generator

## Overview
Generate comprehensive unit tests automatically from your code.

## Features
- Multiple testing frameworks
- Edge case coverage
- Mock generation
- Best practices included

## Supported Frameworks
- Jest (JavaScript/TypeScript)
- Mocha (JavaScript)
- Pytest (Python)
- JUnit (Java)
- Vitest (JavaScript/TypeScript)

## Coverage Levels
- **Basic**: Happy path only
- **Standard**: Happy path + edge cases
- **Comprehensive**: All scenarios + error handling`,
      visibility: 'private',
      pricingType: 'free',
      version: '1.0.0',
    },
  },
  {
    id: 'refactoring-assistant',
    name: 'Code Refactoring Assistant',
    icon: '♻️',
    description: 'Refactor code for better maintainability and performance',
    category: 'pair-programming',
    difficulty: 'advanced',
    data: {
      name: 'Code Refactoring Assistant',
      slug: 'code-refactoring-assistant',
      summary: 'Intelligent code refactoring with design patterns and best practices',
      description: 'This skill analyzes your code and suggests refactoring improvements including design patterns, SOLID principles, and cleaner architecture.',
      category: 'pair-programming',
      tags: ['refactoring', 'clean-code', 'design-patterns', 'solid'],
      difficulty: 'advanced',
      targetAudience: ['senior-developers', 'architects', 'tech-leads'],
      benefits: [
        'Improve code maintainability',
        'Reduce technical debt',
        'Apply design patterns correctly',
        'Follow SOLID principles',
      ],
      features: [
        {
          title: 'Design Pattern Suggestions',
          description: 'Recommends appropriate design patterns',
        },
        {
          title: 'SOLID Principles',
          description: 'Ensures code follows SOLID principles',
        },
        {
          title: 'Before/After Examples',
          description: 'Shows refactored code with explanations',
        },
      ],
      inputs: [
        {
          name: 'code',
          type: 'code',
          label: 'Code to Refactor',
          description: 'Paste the code that needs refactoring',
          required: true,
        },
        {
          name: 'goals',
          type: 'multiselect',
          label: 'Refactoring Goals',
          description: 'What do you want to improve?',
          required: false,
          options: [
            'readability',
            'maintainability',
            'performance',
            'testability',
            'reduce-complexity',
          ],
        },
      ],
      outputs: [
        {
          name: 'refactored_code',
          type: 'code',
          description: 'Refactored code with improvements',
        },
        {
          name: 'explanation',
          type: 'markdown',
          description: 'Detailed explanation of changes made',
        },
      ],
      skillPrompt: `You are an expert software architect with deep knowledge of design patterns, SOLID principles, and clean code practices.

## Your Task
Analyze the provided code and suggest refactoring improvements.

## Input Variables
- {{code}}: The code to refactor
- {{goals}}: Specific refactoring goals

## Analysis Steps
1. Identify code smells
2. Find violations of SOLID principles
3. Spot opportunities for design patterns
4. Detect overly complex logic
5. Find duplication

## Provide
1. **Refactored Code**: Improved version
2. **Explanation**: What changed and why
3. **Patterns Applied**: Design patterns used
4. **Benefits**: How this improves the code
5. **Trade-offs**: Any considerations

Focus on practical, maintainable improvements.`,
      readme: `# Code Refactoring Assistant

## Overview
Intelligent refactoring suggestions with design patterns and clean code principles.

## What It Analyzes
- Code smells
- SOLID principle violations
- Design pattern opportunities
- Complexity issues
- Code duplication

## Refactoring Goals
- Readability
- Maintainability
- Performance
- Testability
- Reduced complexity

## Output
- Refactored code
- Detailed explanations
- Design patterns applied
- Benefits and trade-offs`,
      visibility: 'private',
      pricingType: 'free',
      version: '1.0.0',
    },
  },
  {
    id: 'bug-analyzer',
    name: 'Bug Analysis & Fix',
    icon: '🐛',
    description: 'Analyze bugs and provide fixes with explanations',
    category: 'pair-programming',
    difficulty: 'intermediate',
    data: {
      name: 'Bug Analysis & Fix',
      slug: 'bug-analyzer',
      summary: 'Analyze bugs, identify root causes, and provide fixes',
      description: 'This skill helps you debug issues by analyzing error messages, code context, and providing detailed explanations with fixes.',
      category: 'pair-programming',
      tags: ['debugging', 'troubleshooting', 'error-handling', 'fixes'],
      difficulty: 'intermediate',
      targetAudience: ['developers', 'support-engineers', 'beginners'],
      benefits: [
        'Find root causes faster',
        'Learn debugging techniques',
        'Get working fixes',
        'Understand why bugs happen',
      ],
      features: [
        {
          title: 'Root Cause Analysis',
          description: 'Identifies the underlying cause of bugs',
        },
        {
          title: 'Step-by-Step Fixes',
          description: 'Provides detailed fix instructions',
        },
        {
          title: 'Prevention Tips',
          description: 'Suggests how to avoid similar bugs',
        },
      ],
      inputs: [
        {
          name: 'error_message',
          type: 'textarea',
          label: 'Error Message',
          description: 'Paste the full error message or stack trace',
          required: true,
        },
        {
          name: 'code_context',
          type: 'code',
          label: 'Code Context',
          description: 'Paste the relevant code where the error occurs',
          required: true,
        },
        {
          name: 'what_you_tried',
          type: 'textarea',
          label: 'What Have You Tried?',
          description: 'Describe your attempts to fix it',
          required: false,
        },
      ],
      outputs: [
        {
          name: 'analysis',
          type: 'markdown',
          description: 'Complete bug analysis with root cause and fix',
        },
      ],
      skillPrompt: `You are an expert debugger with deep knowledge of common programming errors and debugging techniques.

## Your Task
Analyze the bug, identify the root cause, and provide a fix.

## Input Variables
- {{error_message}}: The error message or stack trace
- {{code_context}}: The relevant code
- {{what_you_tried}}: User's attempted solutions

## Analysis Structure
### 1. Error Summary
- What is the error?
- When does it occur?

### 2. Root Cause
- Why is this happening?
- What's the underlying issue?

### 3. The Fix
- Provide corrected code
- Explain the changes
- Show before/after

### 4. Why It Works
- Explain the solution
- Reference documentation if helpful

### 5. Prevention
- How to avoid this in future
- Best practices to follow

### 6. Additional Resources
- Links to relevant docs
- Similar issues

Be clear, educational, and provide working solutions.`,
      readme: `# Bug Analysis & Fix

## Overview
Comprehensive bug analysis with root cause identification and fixes.

## What It Does
- Analyzes error messages
- Identifies root causes
- Provides working fixes
- Explains the solution
- Suggests prevention

## Perfect For
- Debugging assistance
- Learning from errors
- Understanding stack traces
- Finding quick fixes

## How to Use
1. Paste error message
2. Include relevant code
3. Describe what you tried
4. Get detailed analysis and fix`,
      visibility: 'private',
      pricingType: 'free',
      version: '1.0.0',
    },
  },
]

export function getTemplateById(id: string): SkillTemplate | undefined {
  return skillTemplates.find((t) => t.id === id)
}

export function getTemplatesByCategory(category: string): SkillTemplate[] {
  return skillTemplates.filter((t) => t.category === category)
}

export function getTemplatesByDifficulty(
  difficulty: string
): SkillTemplate[] {
  return skillTemplates.filter((t) => t.difficulty === difficulty)
}
