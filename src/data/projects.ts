import nfse01 from '../assets/projects/api-nfse/01-licenca.png';
import nfse02 from '../assets/projects/api-nfse/02-buscar-nota.png';
import nfse03 from '../assets/projects/api-nfse/03-iniciar-extracao.png';
import nfse04 from '../assets/projects/api-nfse/04-extraindo.png';
import nfse05 from '../assets/projects/api-nfse/05-resultado-busca.png';
import nfse06 from '../assets/projects/api-nfse/06-notas-fiscais.png';
import nfse07 from '../assets/projects/api-nfse/07-por-competencia.png';
import nfse08 from '../assets/projects/api-nfse/08-empresas.png';
import nfse09 from '../assets/projects/api-nfse/09-nova-empresa.png';
import nfse10 from '../assets/projects/api-nfse/10-licencas.png';
import nfse11 from '../assets/projects/api-nfse/11-configuracoes.png';
import smartParkImg from '../assets/projects/smartparkjf.png';
import reservaQuadraImg from '../assets/projects/reservaquadra.png';
import mbChatImg from '../assets/projects/mbchat.png';

export type Project = {
  slug: string;
  name: string;
  /** Para quem o sistema foi feito, em poucas palavras. */
  audience: string;
  /** A dor, escrita como o cliente falaria. */
  pain: string;
  /** Versão curta da dor, usada na lista do topo da página. */
  painShort: string;
  /** Como era feito antes. */
  before: string;
  /** O que o sistema faz agora. */
  after: string;
  /** Fatos verificáveis sobre o projeto. */
  facts: string[];
  /**
   * Resultado com número real (ex.: "De 6 horas para 10 minutos por mês").
   * PREENCHER: deixe undefined até ter o dado; o bloco só aparece quando houver valor.
   */
  result?: string;
  /** Mensagem que o botão "Tenho esse problema" envia no WhatsApp. */
  ctaMessage: string;
  /**
   * ativo: sistema no ar, com link público.
   * encerrado: entregue, mas sem link público hoje. O caso continua na página sem o link.
   */
  status: 'ativo' | 'encerrado';
  live?: string;
  image: ImageMetadata;
  gallery?: ImageMetadata[];
  imageFit?: 'cover' | 'contain';
};

/** Casos exibidos em "O que eu já resolvi", na ordem da página. */
export const cases: Project[] = [
  {
    slug: 'api-nfse',
    name: 'API NFSe',
    audience: 'Escritórios de contabilidade',
    pain: 'Baixar nota fiscal de serviço uma por uma, empresa por empresa, no portal.',
    painShort: 'Baixar nota fiscal uma por uma no portal',
    before:
      'Todo mês alguém do escritório entra no portal, cliente por cliente, e baixa cada XML na mão.',
    after:
      'O programa entra no Portal Nacional com o certificado digital de cada cliente, baixa todas as notas sozinho no horário programado e organiza tudo por empresa e por mês.',
    facts: [
      'Usado por escritório de contabilidade',
      'Funciona com certificado A1 ou login e senha',
      'O mês inteiro baixado em ZIP com um clique',
    ],
    result: undefined,
    ctaMessage:
      'Olá Pedro! Tenho um escritório e quero parar de baixar notas fiscais uma por uma.',
    status: 'ativo',
    image: nfse06,
    gallery: [nfse06, nfse01, nfse02, nfse03, nfse04, nfse05, nfse07, nfse08, nfse09, nfse10, nfse11],
  },
  {
    slug: 'reservaquadra',
    name: 'ReservaQuadra',
    audience: 'Quadras e centros esportivos',
    pain: 'Receber reserva pelo WhatsApp e ficar correndo atrás de pagamento.',
    painShort: 'Confirmar reserva e PIX pelo WhatsApp',
    before:
      'Horários numa agenda, reserva confirmada por mensagem e PIX conferido um por um no extrato.',
    after:
      'O cliente escolhe quadra e horário pelo site, paga no PIX e a reserva se confirma sozinha quando o pagamento cai. O dono vê a agenda de todas as quadras num painel.',
    facts: [
      'PIX confirmado automaticamente pelo Mercado Pago',
      'Várias quadras e centros no mesmo painel',
      'Campeonatos e comunidade de jogadores',
    ],
    result: undefined,
    ctaMessage: 'Olá Pedro! Tenho quadras e quero um sistema de reservas com pagamento.',
    status: 'ativo',
    live: 'https://reservaquadra.app',
    image: reservaQuadraImg,
  },
  {
    slug: 'mbchat',
    name: 'MBChat',
    audience: 'Escritórios e equipes internas',
    pain: 'Equipe falando de trabalho no WhatsApp pessoal e arquivo se perdendo.',
    painShort: 'Passar arquivo da equipe por WhatsApp pessoal',
    before:
      'Recado importante misturado com conversa pessoal e arquivo indo por e-mail ou pen drive.',
    after:
      'Um chat interno que roda na rede do escritório: mensagens, envio de arquivos e histórico guardado, sem depender de serviço de fora.',
    facts: ['Criado para um escritório de contabilidade', 'Funciona na rede local, sem servidor externo'],
    result: undefined,
    ctaMessage: 'Olá Pedro! Quero um sistema de comunicação interna para a minha equipe.',
    status: 'ativo',
    live: 'https://pedropaivaf.github.io/MBchat',
    image: mbChatImg,
  },
  {
    slug: 'smartparkjf',
    name: 'SmartParkJF',
    audience: 'Estacionamentos',
    pain: 'Controlar entrada de carro, mensalista e caixa no caderno ou na planilha.',
    painShort: 'Anotar entrada de carro no caderno',
    before:
      'Entrada anotada no papel, mensalista conferido de memória e o caixa fechado no fim do dia torcendo para bater.',
    after:
      'Um programa no computador do guichê registra entrada e saída, imprime o ticket e fecha o caixa. O dono acompanha movimento e faturamento pelo navegador, de qualquer lugar.',
    facts: [
      'Feito para um estacionamento de Juiz de Fora',
      'Caixa e relatórios atualizados na hora',
      'Mais de uma unidade no mesmo sistema',
    ],
    result: undefined,
    ctaMessage: 'Olá Pedro! Tenho um estacionamento e quero um sistema de controle.',
    // Projeto encerrado: sem link público (o site antigo está com o certificado SSL vencido).
    status: 'encerrado',
    image: smartParkImg,
  },
];

/** Projetos ativos que não são caso principal (não resolvem uma dor de empresa). */
export const otherProjects = [
  {
    name: 'FitIA',
    desc: 'um aplicativo que monta treinos personalizados com inteligência artificial',
    live: 'https://fitaitreino.netlify.app',
  },
];
