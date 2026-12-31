// Site owner details and optional backends.
// Backends are off unless their environment variables are set at build time (see README).

export const OWNER = {
  name: 'Viren',
  github: 'https://github.com/Fisherman121',
};

const env = import.meta.env;

// EmailJS (Mail window). Service and template IDs are not secret. The public key comes from the
// VITE_EMAILJS_PUBLIC_KEY repo variable at build time (GitHub > Settings > Secrets and variables > Actions > Variables).
export const EMAILJS = {
  serviceId: env.VITE_EMAILJS_SERVICE_ID || 'service_xs5m2ve',
  templateId: env.VITE_EMAILJS_TEMPLATE_ID || 'template_qkusczy',
  publicKey: env.VITE_EMAILJS_PUBLIC_KEY || '',
};
export const EMAIL_ENABLED = Boolean(EMAILJS.serviceId && EMAILJS.templateId && EMAILJS.publicKey);

// MSN live chat backend (HTTP base for history, WebSocket URL for live messages).
export const CHAT_HTTP_URL = env.VITE_CHAT_HTTP_URL || 'https://win95-chat.onrender.com';
export const CHAT_WS_URL = env.VITE_CHAT_WS_URL || 'wss://win95-chat.onrender.com';
export const CHAT_ENABLED = Boolean(CHAT_HTTP_URL && CHAT_WS_URL);

// News feed backend for the taskbar clock pop-up.
export const NEWS_URL = env.VITE_NEWS_URL || '';

// Project pages shown in the Internet Explorer window.
const base = env.BASE_URL || '/';
export const PROJECT_URLS = {
  Nft: `${base}projects/app-review-insights.html`,
  Note: `${base}projects/claude-oss-bot.html`,
  AiAgent: `${base}projects/monaco-biscuit.html`,
  PixelPic: `${base}projects/garbage-detection.html`,
  '3dObject': 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1',
  Fortune: `${base}terminal/index.html`,
  Dos: `${base}dos/index.html`,
  CodeRun: `${base}coderun/index.html`,
  Ajanta: `${base}projects/ajanta-os.html`,
  Monsoon: `${base}projects/monsoon-city.html`,
  DocChat: `${base}projects/doc-chat.html`,
  Manim: `${base}projects/manim-explainer.html`,
  Shopify: `${base}projects/shopify-stores.html`,
};
// Project pages added after the original set. Each opens its page in the Internet Explorer window.
export const MORE_PROJECTS = ['Ajanta', 'Monsoon', 'DocChat', 'Manim', 'Shopify'];
export const PROJECT_LABELS = {
  Nft: 'App Review Insights',
  Note: 'PR Bot',
  AiAgent: 'Monaco-Biscuit',
  PixelPic: 'Garbage Detection',
  '3dObject': 'Free Robux',
  Fortune: 'Terminal',
  Dos: 'DOS Prompt',
  CodeRun: 'Code Runner',
  Ajanta: 'Ajanta OS',
  Monsoon: 'Monsoon City',
  DocChat: 'doc-chat',
  Manim: 'Maths Video Maker',
  Shopify: 'Shopify Stores',
};
export const RESUME_URL = OWNER.github;
// Official video on Rick Astley's YouTube channel (embedded, not copied).
export const RICKROLL_URL = 'https://www.youtube.com/watch?v=dQw4w9WgXcQ';
