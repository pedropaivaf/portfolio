import type { APIRoute } from 'astro';
import { faqs } from '../data/faq';
import { steps } from '../data/process';
import { cases } from '../data/projects';
import { EMAIL, WHATSAPP_NUMBER, needs } from '../data/site';

// Dados públicos lidos pelo servidor MCP (public/mcp.php). São os mesmos textos da página.
export const GET: APIRoute = ({ site }) =>
  new Response(
    JSON.stringify({
      sistemas: cases.map((c) => ({
        nome: c.name,
        publico: c.audience,
        problema: c.pain,
        antes: c.before,
        agora: c.after,
        fatos: c.facts,
        ...(c.live ? { link: c.live } : {}),
      })),
      contratacao: {
        etapas: steps.map((s) => ({ titulo: s.title, texto: s.text })),
        duvidas: faqs.map((f) => ({ pergunta: f.q, resposta: f.a })),
        contato: { whatsapp: `+${WHATSAPP_NUMBER}`, email: EMAIL, pagina: new URL('/contato/', site).href },
      },
      necessidades: needs,
      whatsapp: WHATSAPP_NUMBER,
    }),
    { headers: { 'Content-Type': 'application/json; charset=utf-8' } },
  );
