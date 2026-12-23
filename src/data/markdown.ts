import { faqs } from './faq';
import { steps } from './process';
import { cases, otherProjects } from './projects';
import { EMAIL, GITHUB, INSTAGRAM, LINKEDIN, WA_DEFAULT, WHATSAPP_LABEL } from './site';

const SITE = import.meta.env.SITE.replace(/\/$/, '');

export const SUMMARY =
  'Pedro Paiva Ferreira é desenvolvedor em Juiz de Fora, MG. Cria sistemas sob medida que tiram o trabalho repetitivo da rotina de negócios e atende todo o Brasil pelo WhatsApp e por videochamada.';

const contactList = `- WhatsApp: [${WHATSAPP_LABEL}](${WA_DEFAULT})
- Email: [${EMAIL}](mailto:${EMAIL})
- LinkedIn: ${LINKEDIN}
- GitHub: ${GITHUB}
- Instagram: ${INSTAGRAM}`;

/** Página inicial em Markdown, montada dos mesmos dados que a página usa. */
export const homeMarkdown = () => `# Pedro Paiva: sistemas sob medida

> ${SUMMARY}

Resposta em até 24 horas. A conversa e o orçamento não custam nada.

## Problemas já resolvidos

${cases
  .map((c) =>
    [
      `### ${c.name} (${c.audience})`,
      `**Problema:** ${c.pain}`,
      `**Antes:** ${c.before}`,
      `**Agora:** ${c.after}`,
      ...(c.result ? [`**Resultado:** ${c.result}`] : []),
      c.facts.map((f) => `- ${f}`).join('\n'),
      ...(c.live ? [`Ver: ${c.live}`] : []),
    ].join('\n\n'),
  )
  .join('\n\n')}

${otherProjects.map((p) => `Também fiz o [${p.name}](${p.live}), ${p.desc}.`).join('\n')}

## Como funciona

${steps.map((s, i) => `${i + 1}. **${s.title}.** ${s.text}`).join('\n')}

## Dúvidas comuns

${faqs.map((f) => `### ${f.q}\n\n${f.a}`).join('\n\n')}

## Contato

${contactList}

## Páginas do site

- [Sobre](${SITE}/sobre/): quem é Pedro Paiva e sua experiência.
- [Contato](${SITE}/contato/): canais de contato e orçamento.
- [Termos de uso](${SITE}/termos/): uso do site e contratação.
- [Privacidade](${SITE}/privacidade/): informações sobre dados e mensagens.
`;

export const contatoMarkdown = () => `# Contato

Me conta o que está tomando o seu tempo. Respondo em até 24 horas, e a conversa e o orçamento não custam nada.

${contactList}

Atendo de Juiz de Fora, MG, e qualquer outra cidade pelo WhatsApp e por videochamada.
`;
