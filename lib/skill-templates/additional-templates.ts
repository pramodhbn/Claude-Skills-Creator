import type { SkillTemplate } from './templates'

export const additionalTemplates: SkillTemplate[] = [
  // LEADERSHIP & COMMUNICATION
  {
    id: 'leadership-communication',
    name: 'Leadership Communication Framework',
    icon: '👔',
    description: 'Craft impactful leadership messages and communications',
    category: 'custom',
    difficulty: 'advanced',
    data: {
      name: 'Leadership Communication Framework',
      slug: 'leadership-communication',
      summary: 'Create compelling leadership messages that inspire and align teams',
      description: 'Generate executive communications, team announcements, change management messages, and inspirational content that resonates with your organization.',
      category: 'custom',
      tags: ['leadership', 'communication', 'management', 'executive'],
      difficulty: 'advanced',
      targetAudience: ['executives', 'managers', 'team-leads', 'ceos'],
      benefits: [
        'Clear, inspiring communication',
        'Aligned team messaging',
        'Effective change management',
        'Build trust and credibility',
      ],
      features: [
        {
          title: 'Multiple Message Types',
          description: 'Announcements, vision statements, crisis communication',
        },
        {
          title: 'Tone Customization',
          description: 'Adapt to your leadership style',
        },
        {
          title: 'Stakeholder Analysis',
          description: 'Tailored messaging for different audiences',
        },
      ],
      inputs: [
        {
          name: 'message_purpose',
          type: 'select',
          label: 'Message Purpose',
          description: 'What type of communication?',
          required: true,
          options: ['vision-statement', 'change-announcement', 'team-motivation', 'crisis-communication', 'quarterly-update'],
        },
        {
          name: 'context',
          type: 'textarea',
          label: 'Context',
          description: 'What is happening? What is the situation?',
          required: true,
        },
        {
          name: 'audience',
          type: 'text',
          label: 'Primary Audience',
          description: 'Who will receive this message?',
          required: true,
        },
      ],
      outputs: [
        {
          name: 'communication',
          type: 'markdown',
          description: 'Polished leadership communication message',
        },
      ],
      skillPrompt: `You are an executive communication specialist with expertise in leadership messaging, organizational psychology, and change management.

## Your Task
Create a compelling leadership communication based on the context provided.

## Input Variables
- {{message_purpose}}: Type of communication
- {{context}}: The situation and background
- {{audience}}: Primary recipients

## Communication Framework

### 1. Opening Hook
- Capture attention immediately
- Set the tone

### 2. Context Setting
- Why this matters now
- Current situation

### 3. Core Message
- Clear, concise key points
- Vision or direction

### 4. Emotional Connection
- Empathy and understanding
- Shared values

### 5. Action Items
- What happens next
- Clear expectations

### 6. Inspiring Close
- Forward-looking
- Call to action

## Guidelines

- Use appropriate tone for message type
- Be authentic and genuine
- Address concerns proactively
- Include specific details from context
- Balance confidence with empathy
- Make it memorable and actionable

## Output Format

Provide the leadership communication as a well-structured message ready to deliver.`,
      readme: `# Leadership Communication Framework

## Overview
Professional leadership communication templates for executives, managers, and team leads.

## Message Types
- Vision statements
- Change announcements
- Team motivation
- Crisis communication
- Quarterly updates

## Usage
1. Select your message purpose
2. Provide context and background
3. Specify your audience
4. Receive polished communication

## Features
- Executive-level messaging
- Stakeholder analysis
- Tone adaptation
- Action-oriented

## Best For
- C-level executives
- Department heads
- Team leaders
- Change managers`,
      visibility: 'public',
      pricingType: 'free',
      price: 0,
      version: '1.0.0',
      compatibility: {
        claudeDesktop: true,
        claudeCode: true,
        claudeWeb: false,
      },
      dependencies: {
        skills: [],
        mcpServers: [],
      },
    },
  },

  // PERSONAL BRANDING
  {
    id: 'personal-brand-builder',
    name: 'Personal Brand Builder',
    icon: '⭐',
    description: 'Build your personal brand strategy and content plan',
    category: 'custom',
    difficulty: 'intermediate',
    data: {
      name: 'Personal Brand Builder',
      slug: 'personal-brand-builder',
      summary: 'Create a comprehensive personal brand strategy with content pillars',
      description: 'Develop your personal brand positioning, content strategy, and LinkedIn presence to stand out in your industry.',
      category: 'custom',
      tags: ['personal-branding', 'content-strategy', 'linkedin', 'marketing'],
      difficulty: 'intermediate',
      targetAudience: ['professionals', 'entrepreneurs', 'executives', 'freelancers'],
      benefits: [
        'Clear brand positioning',
        'Content strategy framework',
        'LinkedIn optimization',
        'Thought leadership development',
      ],
      features: [
        {
          title: 'Brand Positioning',
          description: 'Unique value proposition and positioning statement',
        },
        {
          title: 'Content Pillars',
          description: '3-5 core content themes',
        },
        {
          title: 'LinkedIn Profile',
          description: 'Optimized headline, about, and featured sections',
        },
      ],
      inputs: [
        {
          name: 'professional_background',
          type: 'textarea',
          label: 'Professional Background',
          description: 'Your experience, expertise, and current role',
          required: true,
        },
        {
          name: 'target_audience',
          type: 'text',
          label: 'Target Audience',
          description: 'Who do you want to reach?',
          required: true,
        },
        {
          name: 'goals',
          type: 'textarea',
          label: 'Brand Goals',
          description: 'What do you want to achieve with your personal brand?',
          required: true,
        },
      ],
      outputs: [
        {
          name: 'brand_strategy',
          type: 'markdown',
          description: 'Complete personal brand strategy document',
        },
      ],
      skillPrompt: `You are a personal branding strategist with expertise in content marketing, LinkedIn optimization, and thought leadership development.

## Your Task
Create a comprehensive personal brand strategy based on the professional background and goals provided.

## Input Variables
- {{professional_background}}: Experience and expertise
- {{target_audience}}: Who to reach
- {{goals}}: Brand objectives

## Strategy Components

### 1. Brand Positioning Statement
- Who you are
- What you do
- For whom
- Why you are different

### 2. Content Pillars (3-5)
- Core themes that demonstrate expertise
- Topics that resonate with audience
- Mix of education, inspiration, and personal

### 3. LinkedIn Profile Optimization
**Headline:**
- Keyword-rich
- Value proposition
- 220 characters max

**About Section:**
- Hook in first 2 lines
- Your story and expertise
- Social proof
- Call to action

**Featured Section:**
- Portfolio pieces
- Key accomplishments
- Relevant content

### 4. Content Strategy
- Posting frequency
- Content types (posts, articles, videos)
- Engagement tactics
- Hashtag strategy

### 5. Thought Leadership Plan
- Speaking opportunities
- Article topics
- Podcast appearances
- Industry contributions

## Guidelines

- Be authentic and genuine
- Focus on value for audience
- Align with career goals
- Make it sustainable and manageable
- Include specific action steps

## Output Format

Provide a comprehensive brand strategy document with all sections clearly defined and actionable.`,
      readme: `# Personal Brand Builder

## Overview
Build a powerful personal brand that opens doors and creates opportunities.

## What You Get
- Brand positioning statement
- 3-5 content pillars
- LinkedIn profile optimization
- Content strategy framework
- Thought leadership plan

## Perfect For
- Career transitions
- Thought leaders
- Entrepreneurs
- Executives building visibility

## How to Use
1. Describe your background and expertise
2. Define your target audience
3. Specify your brand goals
4. Receive comprehensive strategy

## Tips
- Be specific about your unique value
- Think long-term, not just immediate goals
- Consider what makes you memorable`,
      visibility: 'public',
      pricingType: 'free',
      price: 0,
      version: '1.0.0',
      compatibility: {
        claudeDesktop: true,
        claudeCode: true,
        claudeWeb: false,
      },
      dependencies: {
        skills: [],
        mcpServers: [],
      },
    },
  },
]
