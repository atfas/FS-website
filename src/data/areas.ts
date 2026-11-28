// Practice areas: one entry per area, with its text in each language.
// Each area gets its own page: /areas/<slug>/ (Portuguese) and /en/services/<slug>/ (English).
// The text below is a general description of each area and should be reviewed by the lawyers.
import type { Lang } from '../i18n';

export interface AreaText {
  /** Last part of the page address. Changing it changes the URL. */
  slug: string;
  title: string;
  /** One sentence: shown under the title and used as the page description on Google */
  summary: string;
  intro: string;
  /** "How we can help" list */
  helpsWith: string[];
}

export interface Area {
  id: string;
  icon: string;
  pt: AreaText;
  en: AreaText;
}

export const areas: Area[] = [
  {
    id: 'criminal',
    icon: 'fa-gavel',
    pt: {
      slug: 'criminal-e-contraordenacional',
      title: 'Criminal e Contraordenacional',
      summary: 'Defesa e acompanhamento em processos-crime e em processos de contraordenação.',
      intro:
        'Ser chamado a um processo-crime ou receber uma coima é sempre um momento de preocupação. Acompanhamos arguidos, vítimas e assistentes em todas as fases do processo, explicando cada passo com clareza.',
      helpsWith: [
        'Defesa de arguidos em inquérito, instrução e julgamento',
        'Representação de vítimas e de assistentes',
        'Apresentação de queixas-crime e pedidos de indemnização',
        'Impugnação de coimas e de sanções acessórias',
        'Contraordenações rodoviárias, incluindo a inibição de conduzir',
        'Recursos',
      ],
    },
    en: {
      slug: 'criminal-and-administrative-offences',
      title: 'Criminal and Administrative Offences',
      summary: 'Defence and support in criminal proceedings and in administrative offence (fine) proceedings.',
      intro:
        'Being named in a criminal case or receiving a fine is always worrying. We assist defendants, victims and private prosecutors at every stage of the proceedings, explaining each step clearly.',
      helpsWith: [
        'Defence of defendants during investigation, pre-trial and trial',
        'Representation of victims and private prosecutors',
        'Filing criminal complaints and claims for compensation',
        'Challenging fines and additional penalties',
        'Road traffic offences, including driving bans',
        'Appeals',
      ],
    },
  },
  {
    id: 'insolvency',
    icon: 'fa-chart-line',
    pt: {
      slug: 'insolvencias',
      title: 'Insolvências',
      summary: 'Apoio a pessoas e empresas em situação de insolvência ou em dificuldades financeiras.',
      intro:
        'Quando as dívidas deixam de poder ser pagas, é importante conhecer as opções e agir a tempo. Ajudamos devedores e credores a encontrar a solução adequada a cada caso.',
      helpsWith: [
        'Insolvência de pessoas singulares e pedido de exoneração do passivo restante',
        'Insolvência de empresas',
        'Processos de revitalização e acordos de pagamento',
        'Negociação com credores',
        'Reclamação de créditos em processos de insolvência',
        'Defesa de gerentes e administradores',
      ],
    },
    en: {
      slug: 'insolvency',
      title: 'Insolvency',
      summary: 'Support for individuals and companies that are insolvent or in financial difficulty.',
      intro:
        'When debts can no longer be paid, it is important to know your options and act in time. We help debtors and creditors find the right solution for each case.',
      helpsWith: [
        'Personal insolvency and discharge of remaining debts',
        'Company insolvency',
        'Restructuring proceedings and payment agreements',
        'Negotiation with creditors',
        'Filing creditor claims in insolvency proceedings',
        'Defence of company directors and managers',
      ],
    },
  },
  {
    id: 'corporate',
    icon: 'fa-handshake',
    pt: {
      slug: 'societario-e-comercial',
      title: 'Societário e Comercial',
      summary: 'Assessoria jurídica a empresas, sócios e empresários, da constituição ao dia a dia do negócio.',
      intro:
        'Um negócio precisa de bases jurídicas sólidas. Acompanhamos empresas e empresários na criação da sociedade, nas decisões do dia a dia e nos momentos de mudança.',
      helpsWith: [
        'Constituição de sociedades e alteração de estatutos',
        'Acordos entre sócios',
        'Cessão de quotas e compra e venda de empresas',
        'Contratos comerciais',
        'Dissolução e liquidação de sociedades',
        'Cobrança de dívidas comerciais',
      ],
    },
    en: {
      slug: 'corporate-and-commercial',
      title: 'Corporate and Commercial',
      summary: 'Legal advice for companies, shareholders and business owners, from setting up to day-to-day business.',
      intro:
        'A business needs solid legal foundations. We assist companies and business owners when setting up the company, in day-to-day decisions and in times of change.',
      helpsWith: [
        'Setting up companies and amending articles of association',
        'Shareholder agreements',
        'Transfer of shares and buying or selling a business',
        'Commercial contracts',
        'Dissolution and liquidation of companies',
        'Recovery of commercial debts',
      ],
    },
  },
  {
    id: 'employment',
    icon: 'fa-briefcase',
    pt: {
      slug: 'laboral',
      title: 'Laboral',
      summary: 'Apoio a trabalhadores e a empresas em todas as questões do contrato de trabalho.',
      intro:
        'As relações de trabalho levantam dúvidas tanto a quem trabalha como a quem emprega. Aconselhamos e representamos trabalhadores e empresas, procurando sempre que possível uma solução por acordo.',
      helpsWith: [
        'Despedimentos e cessação do contrato de trabalho',
        'Créditos laborais: salários, férias e subsídios em atraso',
        'Elaboração e revisão de contratos de trabalho',
        'Processos disciplinares',
        'Acidentes de trabalho',
        'Representação em tribunal do trabalho',
      ],
    },
    en: {
      slug: 'employment',
      title: 'Employment',
      summary: 'Support for employees and employers in all matters relating to the employment contract.',
      intro:
        'Employment relationships raise questions for both employees and employers. We advise and represent both, always looking for an agreed solution where possible.',
      helpsWith: [
        'Dismissals and termination of employment',
        'Unpaid wages, holiday pay and allowances',
        'Drafting and reviewing employment contracts',
        'Disciplinary proceedings',
        'Accidents at work',
        'Representation in the employment court',
      ],
    },
  },
  {
    id: 'family',
    icon: 'fa-heart',
    pt: {
      slug: 'familia-e-menores',
      title: 'Família e Menores',
      summary: 'Acompanhamento em divórcios, responsabilidades parentais e outras questões de família.',
      intro:
        'As questões de família pedem sensibilidade e discrição. Acompanhamos cada caso com atenção às pessoas envolvidas, em especial às crianças.',
      helpsWith: [
        'Divórcio por mútuo consentimento ou sem consentimento',
        'Regulação das responsabilidades parentais',
        'Pensão de alimentos',
        'Partilha de bens do casal',
        'Adoção',
        'Regime do maior acompanhado',
      ],
    },
    en: {
      slug: 'family-and-children',
      title: 'Family and Children',
      summary: 'Support in divorce, parental responsibilities and other family matters.',
      intro:
        'Family matters call for sensitivity and discretion. We handle each case with care for the people involved, especially the children.',
      helpsWith: [
        'Divorce by mutual consent or contested divorce',
        'Parental responsibilities (custody and contact)',
        'Child and spousal maintenance',
        'Division of marital property',
        'Adoption',
        'Legal support arrangements for vulnerable adults',
      ],
    },
  },
  {
    id: 'immigration',
    icon: 'fa-globe',
    pt: {
      slug: 'nacionalidade-e-imigracao',
      title: 'Nacionalidade e Imigração',
      summary: 'Apoio em pedidos de nacionalidade portuguesa, vistos e autorizações de residência.',
      intro:
        'Viver em Portugal ou tornar-se cidadão português implica processos com muitos documentos e prazos. Ajudamos a preparar e a acompanhar o seu pedido do início ao fim.',
      helpsWith: [
        'Pedidos de nacionalidade portuguesa',
        'Vistos e autorizações de residência',
        'Renovação de títulos de residência',
        'Reagrupamento familiar',
        'Acompanhamento junto dos serviços de imigração e das conservatórias',
        'Resposta a pedidos recusados',
      ],
    },
    en: {
      slug: 'nationality-and-immigration',
      title: 'Nationality and Immigration',
      summary: 'Help with Portuguese nationality applications, visas and residence permits.',
      intro:
        'Living in Portugal or becoming a Portuguese citizen involves procedures with many documents and deadlines. We help you prepare and follow your application from start to finish.',
      helpsWith: [
        'Portuguese nationality applications',
        'Visas and residence permits',
        'Renewal of residence permits',
        'Family reunification',
        'Dealing with the immigration services and registry offices on your behalf',
        'Responding to refused applications',
      ],
    },
  },
  {
    id: 'real-estate',
    icon: 'fa-house',
    pt: {
      slug: 'contratos-e-imobiliario',
      title: 'Contratos e Imobiliário',
      summary: 'Apoio na compra, venda e arrendamento de imóveis e na elaboração e revisão de contratos.',
      intro:
        'Comprar casa ou assinar um contrato são decisões importantes. Verificamos a documentação e explicamos o que está a assinar, para que decida com segurança.',
      helpsWith: [
        'Compra e venda de imóveis',
        'Contratos-promessa de compra e venda',
        'Arrendamento habitacional e comercial',
        'Despejos e rendas em atraso',
        'Questões de condomínio',
        'Elaboração e revisão de contratos',
      ],
    },
    en: {
      slug: 'contracts-and-real-estate',
      title: 'Contracts and Real Estate',
      summary: 'Help with buying, selling and renting property, and with drafting and reviewing contracts.',
      intro:
        'Buying a home or signing a contract is an important decision. We check the paperwork and explain what you are signing, so you can decide with confidence.',
      helpsWith: [
        'Buying and selling property',
        'Promissory contracts of sale',
        'Residential and commercial leases',
        'Evictions and unpaid rent',
        'Condominium matters',
        'Drafting and reviewing contracts',
      ],
    },
  },
  {
    id: 'inheritance',
    icon: 'fa-scroll',
    pt: {
      slug: 'sucessoes-e-partilhas',
      title: 'Sucessões e Partilhas',
      summary: 'Apoio em heranças, partilhas entre herdeiros, testamentos e doações.',
      intro:
        'Depois da perda de um familiar, tratar da herança pode ser difícil. Explicamos os passos a dar e ajudamos os herdeiros a chegar a uma partilha justa.',
      helpsWith: [
        'Habilitação de herdeiros',
        'Partilha de bens por acordo',
        'Processos de inventário',
        'Testamentos',
        'Doações e planeamento da sucessão',
        'Aceitação ou repúdio da herança',
      ],
    },
    en: {
      slug: 'inheritance-and-estates',
      title: 'Inheritance and Estates',
      summary: 'Help with inheritance, dividing an estate between heirs, wills and gifts.',
      intro:
        'After losing a family member, dealing with the inheritance can be hard. We explain the steps to take and help the heirs reach a fair division.',
      helpsWith: [
        'Formal identification of heirs',
        'Dividing the estate by agreement',
        'Court or notarial estate proceedings',
        'Wills',
        'Gifts and succession planning',
        'Accepting or renouncing an inheritance',
      ],
    },
  },
  {
    id: 'civil',
    icon: 'fa-file-contract',
    pt: {
      slug: 'civil-e-execucoes',
      title: 'Civil e Execuções',
      summary: 'Resolução de conflitos civis e cobrança de dívidas, por acordo ou em tribunal.',
      intro:
        'Quando alguém não cumpre o combinado ou causa um prejuízo, é possível reagir. Procuramos primeiro uma solução por acordo e, quando necessário, defendemos os seus direitos em tribunal.',
      helpsWith: [
        'Cobrança de dívidas e injunções',
        'Ações executivas e penhoras',
        'Defesa de executados, incluindo oposição à execução e à penhora',
        'Responsabilidade civil e pedidos de indemnização',
        'Acidentes de viação',
        'Incumprimento de contratos',
      ],
    },
    en: {
      slug: 'civil-litigation-and-debt-recovery',
      title: 'Civil Litigation and Debt Recovery',
      summary: 'Resolving civil disputes and recovering debts, by agreement or in court.',
      intro:
        'When someone breaks an agreement or causes you a loss, you can act. We look for an agreed solution first and, when necessary, defend your rights in court.',
      helpsWith: [
        'Debt recovery and payment orders',
        'Enforcement proceedings and seizure of assets',
        'Defence against enforcement and seizure',
        'Civil liability and compensation claims',
        'Road traffic accidents',
        'Breach of contract',
      ],
    },
  },
];

/** Address of an area's page in the given language. */
export function areaPath(lang: Lang, area: Area): string {
  return lang === 'pt' ? `/areas/${area.pt.slug}/` : `/en/services/${area.en.slug}/`;
}
