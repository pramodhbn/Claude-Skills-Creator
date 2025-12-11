import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function POST(request: NextRequest) {
  try {
    // Check authentication
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { userInput, skillContext } = await request.json()

    if (!userInput || userInput.trim().length < 5) {
      return NextResponse.json(
        { error: 'Please provide at least a brief description (5+ characters)' },
        { status: 400 }
      )
    }

    // Get AI API key from environment
    const aiApiKey = process.env.AI_API_KEY || process.env.OPENAI_API_KEY

    if (!aiApiKey) {
      return NextResponse.json(
        { error: 'AI API key not configured. Please contact administrator.' },
        { status: 500 }
      )
    }

    // Build context for AI
    const contextInfo = `
Skill Name: ${skillContext?.name || 'Not specified'}
Category: ${skillContext?.category || 'Not specified'}
Target Audience: ${skillContext?.targetAudience?.join(', ') || 'General'}
Configured Inputs: ${skillContext?.inputs?.map((i: any) => i.name).join(', ') || 'None yet'}
`

    // Call OpenAI API (or alternative AI service)
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${aiApiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: `You are an expert prompt engineer specializing in creating high-quality prompts for Claude AI Skills.
Your task is to take a user's brief description and expand it into a comprehensive, professional prompt that:

1. Defines a clear role/persona for Claude
2. Specifies the exact task and objectives
3. References input variables from the skill configuration
4. Provides detailed guidelines and best practices
5. Specifies the expected output format
6. Includes examples where helpful
7. Is well-structured with clear sections

The prompt should be detailed (100-300 lines), professional, and production-ready.`,
          },
          {
            role: 'user',
            content: `Create a comprehensive Claude AI skill prompt based on the following:

USER'S BRIEF DESCRIPTION:
${userInput}

SKILL CONTEXT:
${contextInfo}

Please generate a complete, professional prompt that Claude can use to perform this task effectively. Structure it with clear sections and reference the configured input variables where appropriate.`,
          },
        ],
        temperature: 0.7,
        max_tokens: 2000,
      }),
    })

    if (!response.ok) {
      const errorData = await response.json()
      console.error('AI API Error:', errorData)
      return NextResponse.json(
        {
          error: `AI service error: ${errorData.error?.message || 'Unknown error'}`,
        },
        { status: response.status }
      )
    }

    const data = await response.json()
    const generatedPrompt = data.choices[0]?.message?.content

    if (!generatedPrompt) {
      return NextResponse.json(
        { error: 'Failed to generate prompt' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      prompt: generatedPrompt,
      tokensUsed: data.usage?.total_tokens || 0,
    })
  } catch (error: any) {
    console.error('Generate prompt error:', error)
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    )
  }
}
