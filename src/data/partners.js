export const partners = [
  {
    id: 1,
    name: 'Bet da Sorte',
    slug: 'betdasorte',
    logo: '/partners/bet-da-sorte.png',
    description: 'Casa de apostas parceira oficial do Podcast Beberibe 1285. Use o cupom BEBERIBE para bonus exclusivo!',
    color: '#1a237e',
    website: 'https://www.betdasorte.com',
    featured: true,
    youtubePlaylistId: null,
    invertLogo: true,
  },
  {
    id: 2,
    name: 'BCI Imobiliaria',
    slug: 'bci',
    logo: '/partners/bci-imobiliaria.png',
    description: 'Realizando sonhos em Pernambuco. Encontre seu imovel ideal.',
    color: '#1565c0',
    website: 'https://www.bciimobiliaria.com.br',
    featured: false,
    youtubePlaylistId: null,
    invertLogo: false,
  },
]

export const getFeaturedPartners = () => partners.filter(p => p.featured)
export const getPartnerBySlug = (slug) => partners.find(p => p.slug === slug)
