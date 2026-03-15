import { Tool } from './types.js';
import { Type } from '@google/genai';
import { config } from '../utils/config.js';

/**
 * Example tool template - replace this with your own backend API calls.
 *
 * This demonstrates:
 * 1. How to define tool parameters for Gemini
 * 2. How to call your backend API
 * 3. How to return results to Gemini
 */
export const exampleTool: Tool = {
  definition: {
    name: 'call_backend',
    description: 'Calls your backend API to perform an action. Use this when the user wants to interact with the system.',
    parameters: {
      type: Type.OBJECT,
      properties: {
        action: {
          type: Type.STRING,
          description: 'The action to perform (e.g., "get_data", "create_item", "update_status")',
        },
        payload: {
          type: Type.STRING,
          description: 'JSON string with additional data for the action',
        },
      },
      required: ['action'],
    },
  },

  async execute(args: Record<string, unknown>): Promise<unknown> {
    const action = args.action as string;
    const payload = args.payload ? JSON.parse(args.payload as string) : {};

    // Example: Call your backend API
    const response = await fetch(`${config.backendUrl}/api/${action}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`Backend error: ${response.status} ${response.statusText}`);
    }

    return response.json();
  },
};
