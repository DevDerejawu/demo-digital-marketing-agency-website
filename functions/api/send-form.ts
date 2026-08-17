export async function onRequest(context: any) {

  const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  };
  // ✅ PUT THIS FIRST — Handle OPTIONS preflight
  if (context.request.method === 'OPTIONS') {
    return new Response(null, {
      status: 204,
      headers: corsHeaders,
    });
  }

  // ✅ Then check for POST
  if (context.request.method !== 'POST') {
    return new Response(JSON.stringify({ message: 'Method not allowed' }), {
      status: 405,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }

  try {
    const body = await context.request.json();
    const { formDestinations, telegramChatId, verifiedSenderEmail, clientRecipientEmail, ...formData } = body;

    if (!formDestinations || formDestinations.length === 0) {
      return new Response(JSON.stringify({ message: 'No destinations configured' }), {
        status: 400,
        headers: { ...corsHeaders,'Content-Type': 'application/json' },
      });
    }

    let telegramSuccess = false;
    let emailSuccess = false;

    const formatFormData = (data: Record<string, any>) => {
      return Object.entries(data)
        .filter(([key]) => !['formDestinations', 'telegramChatId', 'verifiedSenderEmail', 'clientRecipientEmail'].includes(key))
        .map(([key, value]) => `*${key}:* ${value || 'Not provided'}`)
        .join('\n');
    };

    // Send to Telegram if enabled
    if (formDestinations.includes('telegram')) {
      try {
        const token = context.env.TELEGRAM_BOT_TOKEN;
        const chatId = telegramChatId || context.env.TELEGRAM_CHAT_ID;
        if (token && chatId) {
          const message = `📩 *New Form Submission*\n\n${formatFormData(formData)}`;
          await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ chat_id: chatId, text: message, parse_mode: 'Markdown' }),
          });
          telegramSuccess = true;
        }
      } catch (error) {
        // Silently fail
      }
    }

    // Send to Brevo (Email) if enabled
    if (formDestinations.includes('email')) {
      try {
        const apiKey = context.env.BREVO_API_KEY;
        if (apiKey && verifiedSenderEmail) {
          const recipient = clientRecipientEmail || verifiedSenderEmail;
          const fields = Object.entries(formData)
            .map(([key, value]) => `<p><strong>${key}:</strong> ${value || 'Not provided'}</p>`)
            .join('');

          await fetch('https://api.brevo.com/v3/smtp/email', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'api-key': apiKey },
            body: JSON.stringify({
              sender: { email: verifiedSenderEmail },
              to: [{ email: recipient }],
              subject: 'New Form Submission',
              htmlContent: `<h2>New Form Submission</h2>${fields}`,
              replyTo: { email: formData.email || verifiedSenderEmail },
            }),
          });
          emailSuccess = true;
        }
      } catch (error) {
        // Silently fail
      }
    }

    if (!telegramSuccess && !emailSuccess) {
      return new Response(
        JSON.stringify({ success: false, message: 'All delivery methods failed' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    return new Response(
      JSON.stringify({ success: true }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ success: false, message: 'Internal server error' }),
      { status: 500, headers: {...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
}