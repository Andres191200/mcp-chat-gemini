import { ai, MODEL } from './client.js';
import { getToolDeclarations, executeToolByName } from '../tools/index.js';
import type { Content, Part } from '@google/genai';

const conversationHistory: Content[] = [];

export async function chat(userMessage: string): Promise<string> {
  const tools = getToolDeclarations();

  // Add user message to history
  conversationHistory.push({
    role: 'user',
    parts: [{ text: userMessage }],
  });

  // Send to Gemini with tools
  let response = await ai.models.generateContent({
    model: MODEL,
    contents: conversationHistory,
    config: {
      tools: tools.length > 0 ? [{ functionDeclarations: tools }] : undefined,
    },
  });

  // Handle function calls (may be multiple rounds)
  while (response.functionCalls && response.functionCalls.length > 0) {
    const functionCall = response.functionCalls[0];
    const fnName = functionCall.name ?? 'unknown';
    console.log(`\n[Calling: ${fnName}]`);

    let result: unknown;
    try {
      result = await executeToolByName(
        fnName,
        (functionCall.args as Record<string, unknown>) ?? {}
      );
    } catch (error) {
      result = { error: error instanceof Error ? error.message : 'Unknown error' };
    }

    // Add model's function call to history
    conversationHistory.push({
      role: 'model',
      parts: [{ functionCall }] as Part[],
    });

    // Add function response to history
    conversationHistory.push({
      role: 'user',
      parts: [
        {
          functionResponse: {
            name: fnName,
            response: { result },
          },
        },
      ] as Part[],
    });

    // Get next response
    response = await ai.models.generateContent({
      model: MODEL,
      contents: conversationHistory,
      config: {
        tools: tools.length > 0 ? [{ functionDeclarations: tools }] : undefined,
      },
    });
  }

  // Add final model response to history
  const responseText = response.text || 'No response';
  conversationHistory.push({
    role: 'model',
    parts: [{ text: responseText }],
  });

  return responseText;
}

export function clearHistory(): void {
  conversationHistory.length = 0;
}
