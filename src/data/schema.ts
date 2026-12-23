import avatar from '../assets/perfil.jpg';
import { faqs } from './faq';
import { EMAIL, GITHUB, INSTAGRAM, LINKEDIN, WHATSAPP_NUMBER } from './site';

export type PageType = 'WebPage' | 'AboutPage' | 'ContactPage';

const services = [
  'Automação de tarefas repetitivas',
  'Sistemas de gestão sob medida',
  'Agendamento e reservas online com pagamento',
  'Sites para empresas',
];

interface PageInfo {
  site: URL;
  url: string;
  title: string;
  description: string;
  pageType: PageType;
}

/** Dados estruturados (JSON-LD): dizem a buscadores e IAs quem é o Pedro e o que ele faz. */
export function pageGraph({ site, url, title, description, pageType }: PageInfo) {
  const abs = (path: string) => new URL(path, site).href;
  const businessId = abs('/#negocio');
  const personId = abs('/#pedro');
  const websiteId = abs('/#site');
  const sameAs = [LINKEDIN, GITHUB, INSTAGRAM];
  const telephone = `+${WHATSAPP_NUMBER}`;
  const isHome = url === abs('/');
  // Na página inicial, o site também declara as páginas institucionais.
  const partOf = { isPartOf: { '@id': websiteId } };
  const innerPages = [
    { '@type': 'AboutPage', path: '/sobre/', name: 'Sobre | Pedro Paiva', mainEntity: { '@id': personId } },
    { '@type': 'ContactPage', path: '/contato/', name: 'Contato | Pedro Paiva', about: { '@id': businessId } },
    { '@type': 'WebPage', path: '/termos/', name: 'Termos de uso | Pedro Paiva' },
    { '@type': 'WebPage', path: '/privacidade/', name: 'Privacidade | Pedro Paiva' },
  ].map(({ '@type': type, path, name, ...rest }) => ({
    '@type': type,
    '@id': `${abs(path)}#pagina`,
    url: abs(path),
    name,
    ...rest,
    ...partOf,
  }));

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['LocalBusiness', 'ProfessionalService'],
        '@id': businessId,
        name: 'Pedro Paiva Ferreira, sistemas sob medida',
        alternateName: 'Pedro Paiva',
        url: abs('/'),
        description:
          'Desenvolvedor em Juiz de Fora que cria sistemas sob medida para tirar o trabalho repetitivo da rotina de negócios.',
        logo: abs('/favicon-512.png'),
        image: abs(avatar.src),
        telephone,
        email: EMAIL,
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Juiz de Fora',
          addressRegion: 'MG',
          addressCountry: 'BR',
        },
        areaServed: { '@type': 'Country', name: 'Brasil' },
        founder: { '@id': personId },
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'sales',
          telephone,
          email: EMAIL,
          url: abs('/contato/'),
          availableLanguage: 'pt-BR',
        },
        makesOffer: services.map((name) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name, provider: { '@id': businessId } },
        })),
        sameAs,
      },
      {
        '@type': 'Person',
        '@id': personId,
        name: 'Pedro Paiva Ferreira',
        jobTitle: 'Desenvolvedor de sistemas',
        url: abs('/sobre/'),
        image: abs(avatar.src),
        sameAs,
      },
      {
        '@type': 'WebSite',
        '@id': websiteId,
        name: 'Pedro Paiva',
        url: abs('/'),
        inLanguage: 'pt-BR',
        publisher: { '@id': businessId },
      },
      {
        '@type': pageType,
        '@id': `${url}#pagina`,
        url,
        name: title,
        description,
        inLanguage: 'pt-BR',
        isPartOf: { '@id': websiteId },
        about: { '@id': businessId },
        ...(isHome ? { hasPart: innerPages.map((p) => ({ '@id': p['@id'] })) } : {}),
      },
      ...(isHome ? innerPages : []),
      // As dúvidas só entram na página em que aparecem.
      ...(isHome
        ? [
            {
              '@type': 'FAQPage',
              '@id': `${url}#duvidas`,
              inLanguage: 'pt-BR',
              mainEntity: faqs.map((f) => ({
                '@type': 'Question',
                name: f.q,
                acceptedAnswer: { '@type': 'Answer', text: f.a },
              })),
            },
          ]
        : []),
    ],
  };
}
