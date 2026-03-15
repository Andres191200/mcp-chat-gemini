const API_URL = 'http://localhost:3001';

export interface ChatResponse {
  response: string;
}

export async function sendMessage(message: string): Promise<ChatResponse> {
  const res = await fetch(`${API_URL}/api/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message }),
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.error || 'Failed to send message');
  }

  return res.json();
}

export async function clearChat(): Promise<void> {
  await fetch(`${API_URL}/api/chat/clear`, { method: 'POST' });
}
