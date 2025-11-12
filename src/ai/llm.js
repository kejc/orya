import { config } from '../core/config.js';

export async function askOllama(prompt, history = []) {
  const body = {
    model: config.MODEL,
    messages: [
      ...history,
      { role: 'user', content: prompt }
    ],
    stream: false,
  };

  const res = await fetch(config.OLLAMA_API + '/chat', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });

  if(!res.ok) {
    const text = await res.text();
    throw new Error(`Ollama error: ${text}`);
  }

  const data = await res.json();
  return data.message?.content || data.response || 'ERROR IN RESPONSE';
};
