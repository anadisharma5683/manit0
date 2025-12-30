import { NextRequest, NextResponse } from 'next/server';

type ModerationResult = {
  isOffensive: boolean;
  senderView: string;
  receiverView: string;
};

export async function POST(req: NextRequest) {
  try {
    const { text } = await req.json();

    if (!text || typeof text !== 'string') {
      return NextResponse.json(
        { error: 'Invalid input' },
        { status: 400 }
      );
    }

    // Call Groq API with updated model
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile', // Updated to current model
        messages: [
          {
            role: 'system',
            content: `You are a content moderation system. Analyze the user's message and determine if it contains offensive, vulgar, profane, or inappropriate language.

If the message is offensive:
- Set isOffensive to true
- Return the original text as senderView
- Rewrite the message into polite, respectful language that preserves the original intent as receiverView

If the message is clean:
- Set isOffensive to false
- Return the original text for both senderView and receiverView

Respond ONLY with valid JSON in this exact format:
{
  "isOffensive": boolean,
  "senderView": "exact original text",
  "receiverView": "cleaned text or original if clean"
}

Do not include any explanation, markdown formatting, or additional text. Only return the JSON object.`
          },
          {
            role: 'user',
            content: text
          }
        ],
        temperature: 0.3,
        max_tokens: 500
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('Groq API error:', errorData);
      throw new Error(`Groq API error: ${response.status}`);
    }

    const data = await response.json();
    const content = data.choices[0]?.message?.content;

    if (!content) {
      throw new Error('No response from AI');
    }

    // Parse JSON response, removing markdown code blocks if present
    let cleanContent = content.trim();
    if (cleanContent.startsWith('```json')) {
      cleanContent = cleanContent.replace(/```json\n?/g, '').replace(/```\n?/g, '');
    } else if (cleanContent.startsWith('```')) {
      cleanContent = cleanContent.replace(/```\n?/g, '');
    }

    const result: ModerationResult = JSON.parse(cleanContent);

    // Validate response structure
    if (
      typeof result.isOffensive !== 'boolean' ||
      typeof result.senderView !== 'string' ||
      typeof result.receiverView !== 'string'
    ) {
      throw new Error('Invalid AI response format');
    }

    return NextResponse.json(result);
  } catch (error) {
    console.error('Moderation error:', error);
    return NextResponse.json(
      { error: 'Moderation failed' },
      { status: 500 }
    );
  }
}

export const runtime = 'edge';