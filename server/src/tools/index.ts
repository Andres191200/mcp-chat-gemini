import type { FunctionDeclaration } from '@google/genai';
import { Tool } from './types.js';
import { exampleTool } from './example.js';

// Register all your tools here
const tools: Tool[] = [
  exampleTool,
  // Add more tools here as you create them
];

export function getToolDeclarations(): FunctionDeclaration[] {
  return tools.map((tool) => tool.definition);
}

export function executeToolByName(
  name: string,
  args: Record<string, unknown>
): Promise<unknown> {
  const tool = tools.find((t) => t.definition.name === name);
  if (!tool) {
    throw new Error(`Unknown tool: ${name}`);
  }
  return tool.execute(args);
}

export { tools };
