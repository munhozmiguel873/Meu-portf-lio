export const NAVIGATION_LINKS = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Projetos', href: '#projetos' },
  { label: 'Contato', href: '#contato' },
]

export const HERO_DATA = {
  heading: 'Olá, eu sou Miguel Dos Santos Munhoz',
  intro:
    'Sou estudante de desenvolvimento de software, com interesse em tecnologias web e criação de projetos digitais.',
  coreTechnologies: ['Python', 'JavaScript', 'HTML', 'CSS'],
  githubUrl: 'https://github.com/munhozmiguel873',
  highlights: [
    '2º ano do ensino médio na Escola SESI de Osvaldo Cruz',
    '1º ano do curso de Linguagem de Programação no SENAI',
    'Interesse em desenvolvimento web, jogos de celular e inteligência artificial',
    'Gosto de jogos, animes e estou sempre aprendendo novas tecnologias',
    'Objetivo: desenvolver minhas habilidades técnicas e criar projetos pessoais publicados no GitHub',
  ],
}

export const ABOUT_DATA = {
  title: 'Sobre mim',
  paragraphs: [
    'Tenho 19 anos e sou estudante da área de desenvolvimento de software. Gosto de transformar ideias em projetos práticos e utilizo ferramentas como VS Code e GitHub no meu aprendizado.',
    'No meu tempo livre, gosto de jogar jogos e explorar o uso de inteligência artificial para criar protótipos simples e experimentar novas possibilidades dentro da programação.',
  ],
}

export const TECH_STACK_DATA = {
  title: 'Tecnologias e ferramentas',
  groups: [
    {
      title: 'Linguagens',
      items: ['HTML5', 'JavaScript', 'Python'],
    },
    {
      title: 'Frameworks e tecnologias web',
      items: ['React', 'Vite', 'Tailwind CSS', 'PWA'],
    },
    {
      title: 'Ferramentas',
      items: ['GitHub', 'VS Code', 'Linux'],
    },
  ],
}

export const OBJECTIVES_DATA = {
  title: 'Objetivos',
  items: [
    'Melhorar minhas habilidades em programação',
    'Desenvolver novos projetos pessoais',
    'Aprender mais sobre desenvolvimento web',
    'Publicar meus projetos no GitHub',
    'Participar de projetos em equipe',
  ],
}

export const PROJECTS_DATA = {
  title: 'Projetos',
  items: [
    {
      id: 'landing-page-evento',
      index: '01',
      title: 'Landing page de evento',
      note: null,
      whatIs:
        'Uma landing page desenvolvida para apresentar informações de um evento de forma clara e acessível.',
      participationLabel: 'O que eu fiz:',
      participation:
        'Desenvolvimento da interface e organização do conteúdo da página.',
      technologies: 'React, Vite, Tailwind CSS e PWA.',
      link: 'https://landing-page-miguel-rho.vercel.app/',
      code: 'https://github.com/munhozmiguel873',
      visualType: 'landing',
      visualAlt:
        'Representação geométrica minimalista da interface da Landing page de evento em preto, branco e cinza',
    },
    {
      id: 'sistema-de-notificacoes',
      index: '02',
      title: 'Sistema de Notificações',
      note: 'Projeto desenvolvido em grupo.',
      whatIs: 'Sistema criado para envio e gerenciamento de notificações.',
      participationLabel: 'Minha participação:',
      participation:
        'Será adicionada conforme o desenvolvimento do projeto.',
      technologies: 'A definir conforme a documentação do projeto.',
      link: 'https://github.com/munhozmiguel873/notificacoes-api4-front',
      code: 'https://github.com/munhozmiguel873',
      visualType: 'notifications',
      visualAlt:
        'Representação geométrica minimalista do Sistema de Notificações em preto, branco e cinza',
    },
    {
      id: 'desafio-copa-do-mundo',
      index: '03',
      title: 'Desafio Copa do Mundo',
      note: 'Projeto desenvolvido em grupo.',
      whatIs:
        'Dashboard web da Copa do Mundo 2026 com listagem de seleções e estádios, busca por nome e filtro por grupos consumindo dados de API.',
      participationLabel: 'Minha participação:',
      participation:
        'Desenvolvimento da interface web, estilização e integração com os endpoints da API.',
      technologies: 'HTML5, CSS3, JavaScript e API REST.',
      link: 'https://github.com/munhozmiguel873/Desafio-copa-do-mundo',
      code: 'https://github.com/munhozmiguel873/Desafio-copa-do-mundo',
      visualType: 'worldcup',
      visualAlt:
        'Representação geométrica minimalista do dashboard Desafio Copa do Mundo em preto, branco e cinza',
    },
  ],
}

export const CONTACT_DATA = {
  title: 'Contato',
  closingText:
    'Se gostou dos meus projetos, entre em contato ou acompanhe meu trabalho pelo GitHub.',
  channels: [
    {
      label: 'E-mail institucional',
      value: 'm.munhoz@aluno.senai.br',
      href: 'mailto:m.munhoz@aluno.senai.br',
      external: false,
    },
    {
      label: 'E-mail pessoal',
      value: 'miguelmunhoz887@gmail.com',
      href: 'mailto:miguelmunhoz887@gmail.com',
      external: false,
    },
    {
      label: 'GitHub',
      value: 'https://github.com/munhozmiguel873',
      href: 'https://github.com/munhozmiguel873',
      external: true,
    },
  ],
}
