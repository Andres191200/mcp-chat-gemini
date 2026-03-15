import 'dotenv/config';

function getEnvVar(name: string, required = true): string {
  const value = process.env[name];
  if (!value && required) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value || '';
}

export const config = {
  googleApiKey: getEnvVar('GOOGLE_API_KEY'),
  backendUrl: getEnvVar('BACKEND_URL', false) || 'http://localhost:3000',
};
