export const siteConfig = {
  name: 'MSK-Star',
  shortName: 'MSK-Star',
  domain: 'msk-star.site', // change this to your actual domain
  url: 'https://msk-star.site',
  description: 'Watch the latest movies and series online for free. Fast, ad-light streaming with high-quality English subtitles.',
  keywords: 'movies, watch movies online, free movies, series, watch series online, english sub, streaming',
  
  // Asset Paths
  logoPath: '/logo.png', // You need to replace public/logo.png with this file
  
  // Terminology (Allows you to easily switch between Movie/Donghua and Movie/Series context)
  terminology: {
    itemSingular: 'Movie',
    itemPlural: 'Movies',
    collection: 'Series',
    episode: 'Episode',
    category: 'Category',
  },
  
  // Social Links
  socials: {
    facebook: 'https://www.facebook.com/',
    telegram: 'https://t.me/',
    twitter: 'https://twitter.com/',
    whatsapp: 'https://whatsapp.com/channel/'
  },

  // Contact Info
  contact: {
    email: 'support@msk-star.site',
    dmcaEmail: 'dmca@msk-star.site'
  },
  
  // Copyright Info
  copyright: {
    year: new Date().getFullYear(),
    text: 'MSK-Star – Movie & Series Stream'
  }
};

export type SiteConfig = typeof siteConfig;
