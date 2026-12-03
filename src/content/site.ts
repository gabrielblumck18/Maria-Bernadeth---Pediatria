// src/content/site.ts
// Central configuration file — all textual content and site data lives here.
// Items marked "A CONFIRMAR" need to be filled in before going to production.

export const site = {
  doctor: {
    name: 'Maria Bernadeth de Sá Freitas',
    title: 'Dra.',
    specialty: 'Pediatria',
    crm: 'CRM-ES 1097',
    rqe: 'RQE 9396',
    // A CONFIRMAR: texto de apresentação em primeira pessoa
    bio: 'A CONFIRMAR — texto de apresentação da médica em primeira pessoa',
    // A CONFIRMAR: foto profissional
    photo: null as null | string,
    photoAlt: 'Foto da Dra. Maria Bernadeth de Sá Freitas, pediatra',
  },
  contact: {
    phone: '(27) 3227-4804',
    phoneLink: 'tel:+552732274804',
    // A CONFIRMAR: número de WhatsApp
    whatsapp: 'A_CONFIRMAR' as string,
    whatsappLink: 'https://wa.me/55CONFIRMAR',
    whatsappMessage: 'Olá! Gostaria de agendar uma consulta.',
  },
  address: {
    street: 'Avenida Nossa Senhora da Penha, 570',
    complement: 'Sala 804',
    neighborhood: 'Praia do Canto',
    city: 'Vitória',
    state: 'ES',
    zip: '29055-131',
    full: 'Av. Nossa Senhora da Penha, 570 — Sala 804, Praia do Canto, Vitória-ES, CEP 29055-131',
    // A CONFIRMAR: embed do Google Maps (src do iframe)
    mapsEmbed: 'A_CONFIRMAR',
    mapsLink:
      'https://maps.google.com/?q=Avenida+Nossa+Senhora+da+Penha+570+Sala+804+Praia+do+Canto+Vitoria+ES',
    wazeLink: 'https://waze.com/ul?ll=-20.2956,-40.3081&navigate=yes',
  },
  insurance: ['Particular', 'Unimed'],
  coverage: {
    cities: ['Vitória', 'Vila Velha'],
    state: 'ES',
  },
  credentials: [
    {
      icon: 'university' as const,
      title: 'Universidade Vila Velha (UVV)',
      description: 'Professora e preceptora de residência médica',
    },
    {
      icon: 'clinic' as const,
      title: 'Policlínica Centro Universitário Vila Velha',
      description: 'Médica assistente',
    },
    {
      icon: 'society' as const,
      title: 'Sociedade Espírito Santense de Pediatria',
      description: 'Membro da diretoria',
    },
  ],
  profiles: {
    doctoralia: 'https://www.doctoralia.com.br/perfil/maria-bernadeth-de-sa-freitas',
    escavador: 'https://www.escavador.com/sobre/2926039/maria-bernadeth-de-sa-freitas',
  },
  meta: {
    // A CONFIRMAR: domínio final do site
    siteUrl: 'https://A_CONFIRMAR.com.br',
    title: 'Dra. Maria Bernadeth | Pediatra em Vitória e Vila Velha (ES)',
    description:
      'Consultas de pediatria em Vitória e Vila Velha. CRM-ES 1097 | RQE 9396. Atende Particular e Unimed. Praia do Canto, Vitória-ES. Ligue: (27) 3227-4804.',
    ogImage: '/og-image.jpg',
    // A CONFIRMAR: perfil no Twitter/X
    twitterHandle: '@A_CONFIRMAR',
  },
  faq: [
    {
      question: 'A partir de que idade posso trazer meu filho para a consulta pediátrica?',
      answer:
        'A pediatria acompanha crianças e adolescentes desde o nascimento até os 18 anos. O acompanhamento começa logo após o nascimento, com as primeiras consultas de puericultura.',
    },
    {
      question: 'Quais convênios são aceitos?',
      answer:
        'São aceitos Particular e Unimed. Recomenda-se confirmar a cobertura do seu plano ao agendar a consulta, pois as coberturas podem variar conforme o contrato.',
    },
    {
      question: 'Com que frequência devo levar meu filho ao pediatra?',
      answer:
        'Nas primeiras semanas de vida, as consultas são mais frequentes. Ao longo do crescimento, seguem o calendário de puericultura recomendado pelas sociedades médicas, que inclui visitas periódicas para acompanhar o desenvolvimento, vacinação e orientações de saúde. Consulte a médica para o calendário ideal para seu filho.',
    },
    {
      question: 'O que é avaliado em uma consulta de puericultura?',
      answer:
        'A puericultura acompanha o crescimento físico (peso, altura, perímetro cefálico), o desenvolvimento neuropsicomotor, a alimentação, o sono, a vacinação e aspectos emocionais. É uma consulta preventiva e orientativa, não apenas para doença.',
    },
    {
      question: 'Posso agendar consulta por telefone?',
      answer:
        'Sim! O agendamento pode ser feito pelo telefone (27) 3227-4804 ou pelo WhatsApp. Entre em contato durante o horário de funcionamento para verificar disponibilidade.',
    },
    {
      question: 'O que fazer em caso de emergência pediátrica?',
      answer:
        'Em situações de emergência, dirija-se ao pronto-atendimento pediátrico mais próximo ou ligue 192 (SAMU). Consultas de rotina não substituem o atendimento de urgência em serviços especializados.',
    },
  ],
  legal: {
    disclaimer:
      'As informações desta página são de caráter exclusivamente informativo e educativo, não substituindo consulta médica presencial. Em caso de urgência ou emergência, procure o pronto-atendimento mais próximo ou ligue para o SAMU: 192.',
    year: new Date().getFullYear(),
    cfmNotice: 'CRM-ES 1097 | RQE 9396 — Especialidade: Pediatria',
  },
}

export type SiteConfig = typeof site
