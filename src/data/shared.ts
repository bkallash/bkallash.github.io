import type { icons } from './icons';

// Facts that don't change between languages: links, slugs, images, stacks.

export const links = {
  email: 'bayankallash@gmail.com',
  whatsapp: 'https://wa.me/970599756244',
  linkedin: 'https://www.linkedin.com/in/bayankallash',
  github: 'https://github.com/bkallash',
  upwork: 'https://www.upwork.com/freelancers/~0121e51312ace6f2ac',
  cv: '/cv/Bayan_Kallash_CV.pdf',
};

export const featured = [
  {
    slug: 'invoice-ocr',
    folio: true,
    shots: ['invoice-flag', 'invoice-review', 'invoice-excel'],
    stack: ['Vision LLM', 'FastAPI', 'PostgreSQL', 'OpenRouter', 'Excel export'],
  },
  {
    slug: 'zakat-chat',
    folio: true,
    shots: ['regchat-answer', 'regchat-start', 'regchat-quote'],
    stack: ['PageIndex', 'OpenRouter', 'FastAPI', 'React + TypeScript', 'MCP server', 'SSE streaming'],
  },
  {
    slug: 'cv-tailor',
    live: 'https://ats-cv-mcp.cvtailor-app.workers.dev/',
    shots: ['cvtailor-demo.mp4'],
    stack: ['MCP server', 'TypeScript', 'Cloudflare Workers', 'Durable Objects (SQLite)', 'OAuth 2.1', '.docx engine'],
  },
] as const;

export type Slug = (typeof featured)[number]['slug'];

export const minor = [
  {
    key: 'form',
    name: 'Form Generator',
    stack: ['Laravel', 'Livewire', 'Gemini'],
    code: 'https://github.com/bkallash/form-generator',
    live: 'https://formgenerator.me/',
  },
  { key: 'fluentia', name: 'Fluentia', stack: ['Laravel', 'React + Inertia', 'Gemini'] },
  { key: 'cinematch', name: 'CineMatch', stack: ['Python', 'FastAPI', 'Embeddings'], code: 'https://github.com/bkallash/cinematch' },
  { key: 'receiptsnap', name: 'ReceiptSnap', stack: ['Laravel', 'React', 'OCR'], code: 'https://github.com/bkallash/receipt-snap' },
] as const;

export const skills = {
  built: ['Python', 'FastAPI', 'Laravel', 'React / TypeScript', 'PostgreSQL', 'Redis', 'Docker', 'Gemini', 'OpenRouter', 'MCP', 'OCR / vision LLMs', 'RAG', 'Multi-agent', 'Evals'],
  also: ['Claude & OpenAI APIs', 'LangGraph', 'pgvector', 'vLLM / Ollama', 'Hugging Face'],
};

// The home page's tool tiles, in two groups: for the AI, and for the software around it.
export const tools: { color: string; names: (keyof typeof icons)[] }[] = [
  { color: 'marigold', names: ['Gemini', 'Claude', 'OpenRouter', 'MCP', 'LangGraph', 'Hugging Face'] },
  { color: 'leaf', names: ['Python', 'FastAPI', 'Laravel', 'React', 'PostgreSQL', 'Docker'] },
];
