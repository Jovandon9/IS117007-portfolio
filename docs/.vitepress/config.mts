import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'en-US',
  appearance: false,
  title: 'Jovan Fernandez',
  description: 'Jovan Fernandez — aspiring civil engineer, IT student, and a portfolio of documented course projects.',
  base: '/IS117007-portfolio/',
  cleanUrls: true,
  lastUpdated: true,
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/IS117007-portfolio/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#0e0e11' }],
    ['meta', { property: 'og:title', content: 'Jovan Fernandez — Portfolio' }],
    ['meta', { property: 'og:description', content: 'Aspiring civil engineer. Explore my coursework, contributions and project decisions.' }]
  ],
  sitemap: { hostname: 'https://jovandon9.github.io/IS117007-portfolio/' },
  themeConfig: {
    logo: '/favicon.svg',
    siteTitle: 'Jovan Fernandez',
    nav: [
      { text: 'Portfolio', link: '/portfolio/b' },
      { text: 'Projects', items: [
        { text: 'Iced-T · T-shirt storefront', link: '/portfolio/tshirt' },
        { text: 'Campus Marketplace · Group project', link: '/portfolio/group' }
      ] },
      { text: 'Résumé', link: '/portfolio/resume' },
      { text: 'More', items: [
        { text: 'Build / Improve record', link: '/build-ab' },
        { text: 'AI Career Atlas', link: '/' },
        { text: 'Internships & entry-level jobs', link: '/guide/remote-jobs' },
        { text: 'Explore roles', link: '/roles/' },
        { text: 'Skill roadmap', link: '/guide/skills-roadmap' },
        { text: 'Research guide', link: '/guide/getting-started' },
        { text: 'Earlier group proposal', link: '/group-business/research' }
      ]}
    ],
    sidebar: {
      '/roles/': [
        { text: 'The role landscape', items: [
          { text: 'Compare all roles', link: '/roles/' },
          { text: 'AI Engineer', link: '/roles/ai-engineer' },
          { text: 'Forward-Deployed AI Engineer', link: '/roles/forward-deployed-engineer' },
          { text: 'ML Engineer', link: '/roles/ml-engineer' },
          { text: 'AI Solutions Architect', link: '/roles/solutions-architect' },
          { text: 'AI Product Manager', link: '/roles/product-manager' },
          { text: 'AI Evaluation Engineer', link: '/roles/evaluation-engineer' },
          { text: 'AI Research Engineer', link: '/roles/research-engineer' },
          { text: 'AI Governance & Safety Specialist', link: '/roles/governance-specialist' }
        ]},
        { text: 'Build your next step', items: [
          { text: 'Skill roadmap', link: '/guide/skills-roadmap' },
          { text: 'Portfolio projects', link: '/guide/portfolio-projects' }
        ]}
      ],
      '/guide/': [{ text: 'Career research toolkit', items: [
        { text: 'Internships & entry-level jobs', link: '/guide/remote-jobs' },
        { text: 'Start your research', link: '/guide/getting-started' },
        { text: 'Skill roadmap', link: '/guide/skills-roadmap' },
        { text: 'Portfolio projects', link: '/guide/portfolio-projects' },
        { text: 'Sources & methodology', link: '/guide/sources' },
        { text: 'Issue changes & verification', link: '/guide/issue-changes' }
      ]}]
    },
    socialLinks: [{ icon: 'github', link: 'https://github.com/Jovandon9/IS117007-portfolio' }],
    search: { provider: 'local' },
    outline: { level: [2, 3] },
    footer: {
      message: 'Coursework portfolio · Career research is educational and independently prepared.',
      copyright: 'Jovan Fernandez · Built with VitePress'
    },
    editLink: {
      pattern: 'https://github.com/Jovandon9/IS117007-portfolio/edit/main/docs/:path',
      text: 'Improve this page on GitHub'
    }
  }
})

