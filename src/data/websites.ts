import type { Website, CategoryData } from '../types';

export const websites: Website[] = [
  // Learning
  {
    id: 'khan-academy',
    title: 'Khan Academy',
    description: 'Free online courses and lessons',
    url: 'https://www.khanacademy.org',
    category: 'learning'
  },
  {
    id: 'coursera',
    title: 'Coursera',
    description: 'Online courses from top universities',
    url: 'https://www.coursera.org',
    category: 'learning'
  },
  {
    id: 'edx',
    title: 'edX',
    description: 'Free online courses from MIT, Harvard, and more',
    url: 'https://www.edx.org',
    category: 'learning'
  },
  {
    id: 'udemy',
    title: 'Udemy',
    description: 'Learn anything online with video courses',
    url: 'https://www.udemy.com',
    category: 'learning'
  },

  // Tech
  {
    id: 'github',
    title: 'GitHub',
    description: 'Code hosting and collaboration platform',
    url: 'https://github.com',
    category: 'tech'
  },
  {
    id: 'stack-overflow',
    title: 'Stack Overflow',
    description: 'Developer community and Q&A site',
    url: 'https://stackoverflow.com',
    category: 'tech'
  },
  {
    id: 'techcrunch',
    title: 'TechCrunch',
    description: 'Latest technology news and startup information',
    url: 'https://techcrunch.com',
    category: 'tech'
  },
  {
    id: 'hacker-news',
    title: 'Hacker News',
    description: 'Social news website focusing on computer science',
    url: 'https://news.ycombinator.com',
    category: 'tech'
  },

  // Finance
  {
    id: 'mint',
    title: 'Mint',
    description: 'Budget tracking and planning',
    url: 'https://www.mint.com',
    category: 'finance'
  },
  {
    id: 'yahoo-finance',
    title: 'Yahoo Finance',
    description: 'Stock quotes, financial news, and market data',
    url: 'https://finance.yahoo.com',
    category: 'finance'
  },
  {
    id: 'investing',
    title: 'Investing.com',
    description: 'Real-time quotes, charts, and financial news',
    url: 'https://www.investing.com',
    category: 'finance'
  },
  {
    id: 'robinhood',
    title: 'Robinhood',
    description: 'Commission-free stock trading app',
    url: 'https://robinhood.com',
    category: 'finance'
  },

  // Travel
  {
    id: 'booking',
    title: 'Booking.com',
    description: 'Hotel reservations and travel deals',
    url: 'https://www.booking.com',
    category: 'travel'
  },
  {
    id: 'airbnb',
    title: 'Airbnb',
    description: 'Unique places to stay and experiences',
    url: 'https://www.airbnb.com',
    category: 'travel'
  },
  {
    id: 'tripadvisor',
    title: 'TripAdvisor',
    description: 'Travel reviews and recommendations',
    url: 'https://www.tripadvisor.com',
    category: 'travel'
  },
  {
    id: 'google-maps',
    title: 'Google Maps',
    description: 'Navigation and location services',
    url: 'https://maps.google.com',
    category: 'travel'
  },

  // Food
  {
    id: 'allrecipes',
    title: 'AllRecipes',
    description: 'Recipe search and meal planning',
    url: 'https://www.allrecipes.com',
    category: 'food'
  },
  {
    id: 'food-network',
    title: 'Food Network',
    description: 'Recipes, cooking shows, and food news',
    url: 'https://www.foodnetwork.com',
    category: 'food'
  },
  {
    id: 'yelp',
    title: 'Yelp',
    description: 'Restaurant reviews and recommendations',
    url: 'https://www.yelp.com',
    category: 'food'
  },
  {
    id: 'doordash',
    title: 'DoorDash',
    description: 'Food delivery from local restaurants',
    url: 'https://www.doordash.com',
    category: 'food'
  },

  // Sports
  {
    id: 'espn',
    title: 'ESPN',
    description: 'Sports news, scores, and highlights',
    url: 'https://www.espn.com',
    category: 'sports'
  },
  {
    id: 'nba',
    title: 'NBA',
    description: 'Official NBA website with scores and stats',
    url: 'https://www.nba.com',
    category: 'sports'
  },
  {
    id: 'fifa',
    title: 'FIFA',
    description: 'Official FIFA website for soccer news',
    url: 'https://www.fifa.com',
    category: 'sports'
  },
  {
    id: 'nfl',
    title: 'NFL',
    description: 'Official NFL website with game coverage',
    url: 'https://www.nfl.com',
    category: 'sports'
  },

  // Games
  {
    id: 'steam',
    title: 'Steam',
    description: 'Digital game distribution platform',
    url: 'https://store.steampowered.com',
    category: 'games'
  },
  {
    id: 'twitch',
    title: 'Twitch',
    description: 'Live streaming platform for gamers',
    url: 'https://www.twitch.tv',
    category: 'games'
  },
  {
    id: 'ign',
    title: 'IGN',
    description: 'Video game reviews and news',
    url: 'https://www.ign.com',
    category: 'games'
  },
  {
    id: 'metacritic',
    title: 'Metacritic',
    description: 'Game and movie reviews aggregation',
    url: 'https://www.metacritic.com',
    category: 'games'
  }
];

export const categories: CategoryData[] = [
  {
    id: 'learning',
    name: 'Learning',
    icon: 'school',
    color: '#2196F3'
  },
  {
    id: 'tech',
    name: 'Tech',
    icon: 'computer',
    color: '#FF9800'
  },
  {
    id: 'finance',
    name: 'Finance',
    icon: 'account_balance',
    color: '#4CAF50'
  },
  {
    id: 'travel',
    name: 'Travel',
    icon: 'flight',
    color: '#9C27B0'
  },
  {
    id: 'food',
    name: 'Food',
    icon: 'restaurant',
    color: '#F44336'
  },
  {
    id: 'sports',
    name: 'Sports',
    icon: 'sports_soccer',
    color: '#795548'
  },
  {
    id: 'games',
    name: 'Games',
    icon: 'sports_esports',
    color: '#607D8B'
  }
]; 