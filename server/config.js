const env = process.env;
const config = {
  port: env.PORT ?? 3000,
  mongoUri: env.MONGODB_URI,
  jwtSecret: env.JWT_SECRET,
  secureCookie: env.NODE_ENV === 'production',
  llm: { key: env.LLM_API_KEY, baseUrl: env.LLM_BASE_URL ?? 'https://api.groq.com/openai/v1', model: env.LLM_MODEL ?? 'openai/gpt-oss-120b' },
};
if (!config.mongoUri || !config.llm.key || !config.jwtSecret || config.jwtSecret.length < 32) {
  throw new Error('Set MONGODB_URI, LLM_API_KEY and a 32+ character JWT_SECRET in .env');
}
export default config;
