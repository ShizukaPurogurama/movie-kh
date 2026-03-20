const catalogVideos = [
  {
    id: 'neon-shogun',
    slug: 'neon-shogun',
    title: 'Neon Shogun',
    type: 'series',
    description:
      'A rogue heir to an extinct clan pilots an ancient blade-frame through a flooded megacity where spirits are coded into every streetlight.',
    shortDescription: 'Cyber samurai clash with machine spirits in a rain-soaked future capital.',
    year: 2026,
    language: 'Japanese',
    status: 'ongoing',
    studio: 'Kiteframe Studio',
    maturityRating: 'PG-13',
    duration: '24m',
    totalEpisodes: 8,
    genres: ['action', 'cyberpunk', 'fantasy'],
    categoryIds: ['series', 'trending'],
    thumbnailUrl:
      'https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=800&q=80',
    bannerUrl:
      'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1600&q=80',
    trailerUrl: 'https://www.youtube.com/embed/YI6rM5hJqPk',
    accent: '#59f1db',
    popularity: 98340,
    views: 1284500,
    featured: true,
    isTrending: true,
    isNewRelease: true,
    releaseAt: '2026-02-14T09:00:00.000Z',
    tags: ['samurai', 'mecha', 'rain city'],
  },
  {
    id: 'starlight-odyssey',
    slug: 'starlight-odyssey',
    title: 'Starlight Odyssey',
    type: 'movie',
    description:
      'An idol pilot and a runaway mapmaker chase a vanished constellation that appears once every century beyond the moonlit belts of Saturn.',
    shortDescription: 'A cinematic space fantasy with music, myth, and impossible gravity.',
    year: 2025,
    language: 'Japanese / English',
    status: 'completed',
    studio: 'Blue Harbor Pictures',
    maturityRating: 'PG',
    duration: '1h 56m',
    totalEpisodes: 1,
    genres: ['adventure', 'fantasy', 'romance'],
    categoryIds: ['movies', 'featured'],
    thumbnailUrl:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80',
    bannerUrl:
      'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1600&q=80',
    trailerUrl: 'https://www.youtube.com/embed/5PSNL1qE6VY',
    streamUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
    qualities: {
      '1080p': 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
      '720p': 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    },
    accent: '#ffc857',
    popularity: 74620,
    views: 965400,
    featured: true,
    isTrending: true,
    releaseAt: '2025-11-08T08:00:00.000Z',
    tags: ['space opera', 'music', 'festival'],
  },
  {
    id: 'monsoon-spirits',
    slug: 'monsoon-spirits',
    title: 'Monsoon Spirits',
    type: 'series',
    description:
      'A weather shrine apprentice can hear the voices inside every storm, but each answered prayer drags her closer to the sea gods she betrayed.',
    shortDescription: 'A tender supernatural drama set between temples, storms, and old promises.',
    year: 2024,
    language: 'Japanese',
    status: 'completed',
    studio: 'Southwind Animation',
    maturityRating: 'PG-13',
    duration: '26m',
    totalEpisodes: 12,
    genres: ['drama', 'supernatural', 'slice-of-life'],
    categoryIds: ['series', 'new-releases'],
    thumbnailUrl:
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
    bannerUrl:
      'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1600&q=80',
    trailerUrl: 'https://www.youtube.com/embed/6ZfuNTqbHE8',
    accent: '#67aefc',
    popularity: 56220,
    views: 714800,
    featured: false,
    isNewRelease: true,
    releaseAt: '2024-12-01T08:00:00.000Z',
    tags: ['storm magic', 'folklore', 'coming-of-age'],
  },
  {
    id: 'glass-comet',
    slug: 'glass-comet',
    title: 'Glass Comet',
    type: 'movie',
    description:
      'When a comet turns the snowfields into mirrored oceans, a courier must outrun a cult that believes his memories belong to the sky.',
    shortDescription: 'High-speed fantasy thriller with crystalline worlds and a heartbroken courier.',
    year: 2026,
    language: 'Japanese',
    status: 'completed',
    studio: 'Silver Peak',
    maturityRating: 'PG-13',
    duration: '1h 42m',
    totalEpisodes: 1,
    genres: ['thriller', 'fantasy', 'adventure'],
    categoryIds: ['movies', 'trending'],
    thumbnailUrl:
      'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=80',
    bannerUrl:
      'https://images.unsplash.com/photo-1482192505345-5655af888cc4?auto=format&fit=crop&w=1600&q=80',
    trailerUrl: 'https://www.youtube.com/embed/qEVUtrk8_B4',
    streamUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',
    qualities: {
      '1080p': 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',
      '720p': 'https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    },
    accent: '#ff8159',
    popularity: 64810,
    views: 835200,
    featured: true,
    isTrending: true,
    releaseAt: '2026-01-20T08:00:00.000Z',
    tags: ['snow chase', 'mystery', 'prophecy'],
  },
  {
    id: 'ember-mecha',
    slug: 'ember-mecha',
    title: 'Ember Mecha',
    type: 'series',
    description:
      'Young scavengers rebuild fallen war machines to defend a desert colony where every sunrise ignites a forgotten battlefield.',
    shortDescription: 'An energetic mecha serial with found family, rust storms, and giant silhouettes.',
    year: 2025,
    language: 'Japanese / Khmer',
    status: 'ongoing',
    studio: 'Volt Harbor',
    maturityRating: 'PG-13',
    duration: '23m',
    totalEpisodes: 10,
    genres: ['action', 'mecha', 'adventure'],
    categoryIds: ['series', 'featured'],
    thumbnailUrl:
      'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=800&q=80',
    bannerUrl:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80',
    trailerUrl: 'https://www.youtube.com/embed/bTqVqk7FSmY',
    accent: '#ff8f4a',
    popularity: 59240,
    views: 680900,
    featured: true,
    releaseAt: '2025-09-11T08:00:00.000Z',
    tags: ['desert', 'mecha', 'rebellion'],
  },
  {
    id: 'lunar-archive',
    slug: 'lunar-archive',
    title: 'Lunar Archive',
    type: 'movie',
    description:
      'A library built inside the moon unlocks one forbidden memory at a time, and each chapter rewrites the future of the people reading it.',
    shortDescription: 'Elegant sci-fi mystery with archival chambers, hidden lovers, and impossible books.',
    year: 2024,
    language: 'Japanese / English',
    status: 'completed',
    studio: 'Morrow Vale',
    maturityRating: 'PG',
    duration: '1h 48m',
    totalEpisodes: 1,
    genres: ['mystery', 'sci-fi', 'romance'],
    categoryIds: ['movies', 'new-releases'],
    thumbnailUrl:
      'https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?auto=format&fit=crop&w=800&q=80',
    bannerUrl:
      'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1600&q=80',
    trailerUrl: 'https://www.youtube.com/embed/4HHQJj7NwVw',
    streamUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
    qualities: {
      '1080p': 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
      '720p': 'https://storage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    },
    accent: '#b091ff',
    popularity: 51100,
    views: 604100,
    featured: false,
    isNewRelease: true,
    releaseAt: '2024-10-04T08:00:00.000Z',
    tags: ['memory', 'moon base', 'archive'],
  },
  {
    id: 'abyssal-kite',
    slug: 'abyssal-kite',
    title: 'Abyssal Kite',
    type: 'series',
    description:
      'Deep-sea couriers glide between trench colonies on biomechanical kites, carrying messages too dangerous to trust to satellites.',
    shortDescription: 'Oceanic sci-fi adventure with pressure cities and breathtaking abyss runs.',
    year: 2026,
    language: 'Japanese',
    status: 'ongoing',
    studio: 'Pelagic Works',
    maturityRating: 'PG-13',
    duration: '25m',
    totalEpisodes: 6,
    genres: ['adventure', 'sci-fi', 'action'],
    categoryIds: ['series', 'trending'],
    thumbnailUrl:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
    bannerUrl:
      'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1600&q=80',
    trailerUrl: 'https://www.youtube.com/embed/TcMBFSGVi1c',
    accent: '#4cc9f0',
    popularity: 67280,
    views: 751900,
    featured: true,
    isTrending: true,
    releaseAt: '2026-03-01T08:00:00.000Z',
    tags: ['ocean cities', 'courier', 'biotech'],
  },
  {
    id: 'aurora-ronin',
    slug: 'aurora-ronin',
    title: 'Aurora Ronin',
    type: 'movie',
    description:
      'A wandering swordsman follows an aurora that only appears above battlefields, discovering every duel is part of a celestial ritual.',
    shortDescription: 'A painterly samurai feature about grief, discipline, and northern light.',
    year: 2023,
    language: 'Japanese',
    status: 'completed',
    studio: 'Northlight House',
    maturityRating: 'PG-13',
    duration: '1h 34m',
    totalEpisodes: 1,
    genres: ['action', 'historical', 'fantasy'],
    categoryIds: ['movies', 'featured'],
    thumbnailUrl:
      'https://images.unsplash.com/photo-1470115636492-6d2b56f9146d?auto=format&fit=crop&w=800&q=80',
    bannerUrl:
      'https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1600&q=80',
    trailerUrl: 'https://www.youtube.com/embed/8Qn_spdM5Zg',
    streamUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
    qualities: {
      '1080p': 'https://storage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
      '720p': 'https://storage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    },
    accent: '#a0ff7f',
    popularity: 44690,
    views: 522400,
    featured: false,
    releaseAt: '2023-08-18T08:00:00.000Z',
    tags: ['samurai', 'aurora', 'duel'],
  },
];

const categories = [
  {
    id: 'movies',
    name: 'Movies',
    slug: 'movies',
    description: 'Standalone anime films and event premieres.',
    spotlightVideoId: 'starlight-odyssey',
  },
  {
    id: 'series',
    name: 'Series',
    slug: 'series',
    description: 'Bingeable seasonal stories with weekly drops.',
    spotlightVideoId: 'neon-shogun',
  },
  {
    id: 'trending',
    name: 'Trending',
    slug: 'trending',
    description: 'The most watched titles this week.',
    spotlightVideoId: 'glass-comet',
  },
  {
    id: 'new-releases',
    name: 'New Releases',
    slug: 'new-releases',
    description: 'Fresh uploads and recent arrivals.',
    spotlightVideoId: 'abyssal-kite',
  },
  {
    id: 'featured',
    name: 'Featured',
    slug: 'featured',
    description: 'Editor picks and premium showcases.',
    spotlightVideoId: 'ember-mecha',
  },
];

const genres = [
  { id: 'action', name: 'Action' },
  { id: 'adventure', name: 'Adventure' },
  { id: 'cyberpunk', name: 'Cyberpunk' },
  { id: 'drama', name: 'Drama' },
  { id: 'fantasy', name: 'Fantasy' },
  { id: 'historical', name: 'Historical' },
  { id: 'mecha', name: 'Mecha' },
  { id: 'mystery', name: 'Mystery' },
  { id: 'romance', name: 'Romance' },
  { id: 'sci-fi', name: 'Sci-Fi' },
  { id: 'slice-of-life', name: 'Slice of Life' },
  { id: 'supernatural', name: 'Supernatural' },
  { id: 'thriller', name: 'Thriller' },
];

const banners = [
  {
    id: 'banner-1',
    videoId: 'neon-shogun',
    kicker: 'New Episode',
    headline: 'Forged in neon. Ruled by spirits. Broadcast in real time.',
    subheadline:
      'Watch the Midnight Ward arc now with synced audio, episode tracking, and premium quality playback.',
    rank: 1,
  },
  {
    id: 'banner-2',
    videoId: 'starlight-odyssey',
    kicker: 'Feature Film',
    headline: 'A cosmic road movie painted across Saturnian skies.',
    subheadline:
      'Starlight Odyssey headlines this week with a theatrical transfer and director commentary trailer.',
    rank: 2,
  },
  {
    id: 'banner-3',
    videoId: 'abyssal-kite',
    kicker: 'Trending Premiere',
    headline: 'Dive below the pressure line into the season s sharpest sci-fi ride.',
    subheadline:
      'Abyssal Kite is climbing fast with new episodes, layered worldbuilding, and a relentless ocean chase.',
    rank: 3,
  },
];

const featured = {
  hero: {
    'hero-1': { id: 'hero-1', videoId: 'neon-shogun', bannerId: 'banner-1', rank: 1 },
    'hero-2': { id: 'hero-2', videoId: 'starlight-odyssey', bannerId: 'banner-2', rank: 2 },
    'hero-3': { id: 'hero-3', videoId: 'abyssal-kite', bannerId: 'banner-3', rank: 3 },
  },
  spotlight: {
    'glass-comet': { videoId: 'glass-comet', rank: 1 },
    'ember-mecha': { videoId: 'ember-mecha', rank: 2 },
    'lunar-archive': { videoId: 'lunar-archive', rank: 3 },
  },
};

const episodes = {
  'neon-shogun': {
    'ep-1': {
      id: 'ep-1',
      title: 'Blade Signal',
      number: 1,
      duration: '24m',
      description: 'Kaito discovers the clan frame hidden beneath the flooded railway district.',
      streamUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
      qualities: {
        '1080p': 'https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
        '720p': 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
      },
      releasedAt: '2026-02-14T09:00:00.000Z',
    },
    'ep-2': {
      id: 'ep-2',
      title: 'Static Shrine',
      number: 2,
      duration: '24m',
      description: 'An old shrine AI offers a contract that could save the district or erase it.',
      streamUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
      qualities: {
        '1080p': 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
        '720p': 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
      },
      releasedAt: '2026-02-21T09:00:00.000Z',
    },
    'ep-3': {
      id: 'ep-3',
      title: 'Ghost Frequency',
      number: 3,
      duration: '24m',
      description: 'The enemy broadcasts a duel challenge through every billboard in the city.',
      streamUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
      qualities: {
        '1080p': 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
        '720p': 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
      },
      releasedAt: '2026-02-28T09:00:00.000Z',
    },
  },
  'monsoon-spirits': {
    'ep-1': {
      id: 'ep-1',
      title: 'Rain Name',
      number: 1,
      duration: '26m',
      description: 'A summer storm returns a forgotten name to the shrine apprentice.',
      streamUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
      qualities: {
        '1080p': 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
        '720p': 'https://storage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
      },
      releasedAt: '2024-12-01T08:00:00.000Z',
    },
    'ep-2': {
      id: 'ep-2',
      title: 'Sea Ledger',
      number: 2,
      duration: '26m',
      description: 'The tide spirits collect on a debt no human was meant to remember.',
      streamUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
      qualities: {
        '1080p': 'https://storage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
        '720p': 'https://storage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
      },
      releasedAt: '2024-12-08T08:00:00.000Z',
    },
    'ep-3': {
      id: 'ep-3',
      title: 'Lantern Current',
      number: 3,
      duration: '26m',
      description: 'Festival lanterns drift upstream toward a storm that should not exist.',
      streamUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
      qualities: {
        '1080p': 'https://storage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
        '720p': 'https://storage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
      },
      releasedAt: '2024-12-15T08:00:00.000Z',
    },
  },
  'ember-mecha': {
    'ep-1': {
      id: 'ep-1',
      title: 'Ashline Garage',
      number: 1,
      duration: '23m',
      description: 'A scavenger crew powers up a war relic minutes before the desert front collapses.',
      streamUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
      qualities: {
        '1080p': 'https://storage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
        '720p': 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
      },
      releasedAt: '2025-09-11T08:00:00.000Z',
    },
    'ep-2': {
      id: 'ep-2',
      title: 'Dust Choir',
      number: 2,
      duration: '23m',
      description: 'A hidden broadcast reveals why the colony was abandoned in the first place.',
      streamUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
      qualities: {
        '1080p': 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
        '720p': 'https://storage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4',
      },
      releasedAt: '2025-09-18T08:00:00.000Z',
    },
    'ep-3': {
      id: 'ep-3',
      title: 'Heat Mirage',
      number: 3,
      duration: '23m',
      description: 'Enemy scouts appear inside a mirage shaped like a city that never existed.',
      streamUrl:
        'https://storage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4',
      qualities: {
        '1080p':
          'https://storage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4',
        '720p': 'https://storage.googleapis.com/gtv-videos-bucket/sample/VolkswagenGTIReview.mp4',
      },
      releasedAt: '2025-09-25T08:00:00.000Z',
    },
  },
  'abyssal-kite': {
    'ep-1': {
      id: 'ep-1',
      title: 'Pressure Bloom',
      number: 1,
      duration: '25m',
      description: 'A courier accepts a package that changes shape as the water deepens.',
      streamUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/VolkswagenGTIReview.mp4',
      qualities: {
        '1080p': 'https://storage.googleapis.com/gtv-videos-bucket/sample/VolkswagenGTIReview.mp4',
        '720p': 'https://storage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4',
      },
      releasedAt: '2026-03-01T08:00:00.000Z',
    },
    'ep-2': {
      id: 'ep-2',
      title: 'Trench Mail',
      number: 2,
      duration: '25m',
      description: 'A city of glass coral refuses delivery unless the courier races its guardian swarm.',
      streamUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4',
      qualities: {
        '1080p': 'https://storage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4',
        '720p': 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
      },
      releasedAt: '2026-03-08T08:00:00.000Z',
    },
    'ep-3': {
      id: 'ep-3',
      title: 'Blue Static',
      number: 3,
      duration: '25m',
      description: 'A signal from the abyss points toward a colony missing from every chart.',
      streamUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
      qualities: {
        '1080p': 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
        '720p': 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
      },
      releasedAt: '2026-03-15T08:00:00.000Z',
    },
  },
};

const users = {
  'user-admin': {
    id: 'user-admin',
    email: 'admin@animatrix.app',
    password: 'Admin@123456',
    displayName: 'Platform Admin',
    avatar: 'https://api.dicebear.com/9.x/bottts/svg?seed=Admin',
    role: 'admin',
    bio: 'Maintains the release calendar, featured shelves, and community moderation.',
    plan: 'Control Room',
    country: 'Cambodia',
    createdAt: '2024-11-20T09:00:00.000Z',
  },
  'user-demo': {
    id: 'user-demo',
    email: 'viewer@animatrix.app',
    password: 'Viewer@123456',
    displayName: 'Mina K',
    avatar: 'https://api.dicebear.com/9.x/adventurer/svg?seed=Mina',
    role: 'user',
    bio: 'Loves prestige sci-fi, rainy city stories, and late-night premiere marathons.',
    plan: 'Pulse',
    country: 'Cambodia',
    createdAt: '2025-01-12T09:00:00.000Z',
  },
  'user-rin': {
    id: 'user-rin',
    email: 'rin@example.com',
    password: 'Rin@123456',
    displayName: 'Rin Sol',
    avatar: 'https://api.dicebear.com/9.x/adventurer/svg?seed=Rin',
    role: 'user',
    bio: 'Reviews every first episode and rates openings like a sport.',
    plan: 'Pulse',
    country: 'Japan',
    createdAt: '2025-03-02T09:00:00.000Z',
  },
};

const comments = {
  'neon-shogun': {
    'comment-1': {
      id: 'comment-1',
      userId: 'user-demo',
      displayName: 'Mina K',
      avatar: 'https://api.dicebear.com/9.x/adventurer/svg?seed=Mina',
      body: 'Episode 3 looks absurdly expensive. The billboard duel setup was perfect.',
      createdAt: '2026-03-11T19:15:00.000Z',
    },
    'comment-2': {
      id: 'comment-2',
      userId: 'user-rin',
      displayName: 'Rin Sol',
      avatar: 'https://api.dicebear.com/9.x/adventurer/svg?seed=Rin',
      body: 'That shrine AI voice design is doing a lot of heavy lifting in the best way.',
      createdAt: '2026-03-12T05:44:00.000Z',
    },
  },
  'starlight-odyssey': {
    'comment-1': {
      id: 'comment-1',
      userId: 'user-rin',
      displayName: 'Rin Sol',
      avatar: 'https://api.dicebear.com/9.x/adventurer/svg?seed=Rin',
      body: 'The last act set piece feels like a music video with actual emotional stakes.',
      createdAt: '2026-03-09T10:30:00.000Z',
    },
  },
  'abyssal-kite': {
    'comment-1': {
      id: 'comment-1',
      userId: 'user-demo',
      displayName: 'Mina K',
      avatar: 'https://api.dicebear.com/9.x/adventurer/svg?seed=Mina',
      body: 'The pressure-city worldbuilding is excellent. I want an art book immediately.',
      createdAt: '2026-03-14T21:04:00.000Z',
    },
  },
};

const ratings = {
  'neon-shogun': {
    'user-demo': { userId: 'user-demo', value: 5, createdAt: '2026-03-11T19:18:00.000Z' },
    'user-rin': { userId: 'user-rin', value: 4, createdAt: '2026-03-12T05:50:00.000Z' },
  },
  'starlight-odyssey': {
    'user-demo': { userId: 'user-demo', value: 5, createdAt: '2026-03-09T10:36:00.000Z' },
    'user-rin': { userId: 'user-rin', value: 5, createdAt: '2026-03-10T06:40:00.000Z' },
  },
  'glass-comet': {
    'user-demo': { userId: 'user-demo', value: 4, createdAt: '2026-03-08T07:00:00.000Z' },
  },
  'abyssal-kite': {
    'user-demo': { userId: 'user-demo', value: 5, createdAt: '2026-03-14T21:08:00.000Z' },
  },
};

const watchHistory = {
  'user-demo': {
    'neon-shogun': {
      userId: 'user-demo',
      videoId: 'neon-shogun',
      episodeId: 'ep-3',
      progress: 0.61,
      positionSeconds: 882,
      durationSeconds: 1440,
      updatedAt: '2026-03-14T22:50:00.000Z',
    },
    'abyssal-kite': {
      userId: 'user-demo',
      videoId: 'abyssal-kite',
      episodeId: 'ep-2',
      progress: 0.37,
      positionSeconds: 555,
      durationSeconds: 1500,
      updatedAt: '2026-03-14T20:15:00.000Z',
    },
  },
};

const favorites = {
  'user-demo': {
    'neon-shogun': {
      userId: 'user-demo',
      videoId: 'neon-shogun',
      addedAt: '2026-03-01T08:00:00.000Z',
    },
    'starlight-odyssey': {
      userId: 'user-demo',
      videoId: 'starlight-odyssey',
      addedAt: '2026-03-03T08:00:00.000Z',
    },
    'abyssal-kite': {
      userId: 'user-demo',
      videoId: 'abyssal-kite',
      addedAt: '2026-03-14T08:00:00.000Z',
    },
  },
};

const toMap = (items) => Object.fromEntries(items.map((item) => [item.id, item]));

export const seedDatabase = {
  users,
  videos: toMap(catalogVideos),
  categories: toMap(categories),
  genres: toMap(genres),
  episodes,
  comments,
  ratings,
  watchHistory,
  favorites,
  featured,
  banners: toMap(banners),
};
