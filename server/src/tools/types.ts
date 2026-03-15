import type { FunctionDeclaration } from '@google/genai';

export interface Tool {
  definition: FunctionDeclaration;
  execute: (args: Record<string, unknown>) => Promise<unknown>;
}
