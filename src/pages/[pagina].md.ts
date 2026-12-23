import type { APIRoute } from 'astro';
import { contatoMarkdown, homeMarkdown } from '../data/markdown';
import { textos } from '../data/textos';

// Versão em Markdown de cada página, para agentes de IA. O public/.htaccess entrega
// estes arquivos quando o pedido vem com "Accept: text/markdown".
export const getStaticPaths = () => [
  { params: { pagina: 'index' }, props: { body: homeMarkdown() } },
  { params: { pagina: 'contato' }, props: { body: contatoMarkdown() } },
  ...textos.map((t) => ({ params: { pagina: t.slug }, props: { body: `${t.markdown}\n` } })),
];

export const GET: APIRoute = ({ props }) =>
  new Response(props.body, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
