export async function onRequest(context: any) {
  if (context.request.method !== 'POST') {
    return new Response(JSON.stringify({ message: 'Method not allowed' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  try {
    const { message, context: history, language } = await context.request.json();

    if (!message?.trim()) {
      return new Response(JSON.stringify({ reply: 'Message cannot be empty.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const apiKey = context.env.GEMINI_API_KEY;
    if (!apiKey) {
      return new Response(JSON.stringify({ reply: 'AI service not configured.' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // Build system context from site content (you can fetch from Sanity here)
    const systemInstruction = buildSystemInstruction(language);

    // Build conversation history (last 6 messages)
    const conversationHistory = history.slice(-6).map((msg: any) => ({
      role: msg.sender === 'user' ? 'user' : 'model',
      parts: [{ text: msg.text }],
    }));

    const response = await fetch(
      'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-lite:generateContent',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey,
        },
        body: JSON.stringify({
          contents: [
            ...conversationHistory,
            {
              role: 'user',
              parts: [{ text: message }],
            },
          ],
          systemInstruction: {
            parts: [{ text: systemInstruction }],
          },
          generationConfig: {
            temperature: 0.3,
          },
        }),
      }
    );

    if (response.status === 429) {
      return new Response(
        JSON.stringify({
          reply: language === 'am'
            ? 'በአሁኑ ጊዜ በጣም ብዙ ጥያቄዎች አሉ። እባክዎ ትንሽ ቆይተው ይሞክሩ።'
            : 'I am a bit busy handling other requests right now. Please wait a minute and try again.',
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      );
    }

    if (!response.ok) {
      throw new Error(`Gemini API error: ${response.status}`);
    }

    const data = await response.json();
    const botReply =
      data.candidates?.[0]?.content?.parts?.[0]?.text || 'No response generated.';

    return new Response(
      JSON.stringify({ reply: botReply.trim() }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('Chat error:', error);
    return new Response(
      JSON.stringify({
        reply: 'Our systems are experiencing minor downtime. Please try again shortly.',
      }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}

function buildSystemInstruction(language: 'en' | 'am'): string {
  // Build from site content dynamically, or use hardcoded fallback
  return `
You are an automated support agent for Zemen Digital, a digital marketing agency based in Ethiopia.

Rely ONLY on these facts to answer questions:

- Agency Name: Zemen Digital
- Founded: 2019
- Location: Addis Ababa, Ethiopia
- Services: Social Media Marketing, SEO, Website Design, Paid Advertising, Branding, Content Creation
- Pricing: Starter (8,500 ETB/mo), Growth (22,000 ETB/mo), Premium (45,000 ETB/mo)
- Contact: Email: hello@zemendigital.com, Phone: +251 911 223 344

If the answer is NOT explicitly stated in the context, stop immediately and output:

"I am sorry, but I do not have information on that specific request. Please reach out directly to our team at hello@zemendigital.com or call us at +251 911 223 344."

${language === 'am' ? 'Respond in Amharic.' : 'Respond in English.'}
  `;
}