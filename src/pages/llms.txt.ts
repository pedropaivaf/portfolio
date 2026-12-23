import type { APIRoute } from 'astro';
import { SUMMARY } from '../data/markdown';
import { cases } from '../data/projects';
import { textos } from '../data/textos';

export const GET: APIRoute = ({ site }) => {
  const abs = (p: string) => new URL(p, site).href;
  const body = `# Pedro Paiva

> ${SUMMARY}

Orçamento sem compromisso, com valor fechado por escrito. Resposta em até 24 horas.

## Páginas

- [Início](${abs('/index.md')}): problemas já resolvidos, como funciona e dúvidas comuns
- [Contato](${abs('/contato.md')}): WhatsApp, email e redes
${textos.map((t) => `- [${t.titulo}](${abs(`/${t.slug}.md`)}): ${t.descricao}`).join('\n')}

## Sistemas feitos

${cases.map((c) => `- ${c.live ? `[${c.name}](${c.live})` : c.name}: ${c.audience}. ${c.after}`).join('\n')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
