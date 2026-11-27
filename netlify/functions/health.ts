import process from 'node:process';

export default async function handler(): Promise<Response> {
  return new Response(
    JSON.stringify({
      status: 'ok',
      ttsModel: 'gemini-3.8-flash-lite-tts',
      configured: Boolean(process.env.GEMINI_API_KEY?.trim()),
    }),
    {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    }
  );
}
