interface ChatMessage {
  sender: 'user' | 'bot';
  text: string;
}

export async function sendChatMessage(
  userMessage: string,
  contextMessages: ChatMessage[],
  language: 'en' | 'am'
): Promise<{ reply: string }> {
  const response = await fetch('/chat/chat', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      message: userMessage,
      context: contextMessages,
      language,
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(error || 'Failed to send message');
  }

  const data = await response.json();
  return { reply: data.reply };
}