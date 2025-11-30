// RSS Feed Service for Academic Opportunities
// Handles fetching and parsing RSS feeds from verified sources

import type { Article, ArticleCategory, Discipline } from '../types';
import { generateId } from '../utils/helpers';
import { ALL_RSS_FEEDS, INDIA_RSS_FEEDS, INTERNATIONAL_RSS_FEEDS, type RssSource } from './realDataSources';

// CORS proxies (use one that works, fallback to others)
const CORS_PROXIES = [
  'https://api.allorigins.win/raw?url=',
  'https://corsproxy.io/?',
  'https://api.codetabs.com/v1/proxy?quest=',
];

interface RssItem {
  title?: string;
  description?: string;
  link?: string;
  pubDate?: string;
  category?: string | string[];
  author?: string;
  guid?: string;
}

// Simple XML parser for RSS feeds
function parseXmlToItems(xmlString: string): RssItem[] {
  try {
    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(xmlString, 'text/xml');

    // Check for parse errors
    const parseError = xmlDoc.querySelector('parsererror');
    if (parseError) {
      console.warn('XML parse error, attempting to clean');
      return [];
    }

    const items = xmlDoc.querySelectorAll('item');
    const parsedItems: RssItem[] = [];

    items.forEach((item) => {
      parsedItems.push({
        title: item.querySelector('title')?.textContent?.trim() || undefined,
        description: item.querySelector('description')?.textContent?.trim() || 
                    item.querySelector('content\\:encoded')?.textContent?.trim() || undefined,
        link: item.querySelector('link')?.textContent?.trim() || undefined,
        pubDate: item.querySelector('pubDate')?.textContent?.trim() || 
                item.querySelector('dc\\:date')?.textContent?.trim() || undefined,
        author: item.querySelector('author')?.textContent?.trim() ||
               item.querySelector('dc\\:creator')?.textContent?.trim() || undefined,
        guid: item.querySelector('guid')?.textContent?.trim() || undefined,
      });
    });

    // Also check for Atom feeds
    if (parsedItems.length === 0) {
      const entries = xmlDoc.querySelectorAll('entry');
      entries.forEach((entry) => {
        const linkEl = entry.querySelector('link[rel="alternate"]') || entry.querySelector('link');
        parsedItems.push({
          title: entry.querySelector('title')?.textContent?.trim() || undefined,
          description: entry.querySelector('summary')?.textContent?.trim() ||
                      entry.querySelector('content')?.textContent?.trim() || undefined,
          link: linkEl?.getAttribute('href') || linkEl?.textContent?.trim() || undefined,
          pubDate: entry.querySelector('published')?.textContent?.trim() ||
                  entry.querySelector('updated')?.textContent?.trim() || undefined,
          author: entry.querySelector('author name')?.textContent?.trim() || undefined,
          guid: entry.querySelector('id')?.textContent?.trim() || undefined,
        });
      });
    }

    return parsedItems;
  } catch (error) {
    console.error('Error parsing XML:', error);
    return [];
  }
}

// Strip HTML tags from content
function stripHtml(html: string): string {
  return html
    .replace(/<[^>]*>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .trim();
}

// Infer discipline from title/description
function inferDisciplines(text: string): Discipline[] {
  const disciplines: Discipline[] = [];
  const lowerText = text.toLowerCase();

  if (lowerText.includes('computer') || lowerText.includes('software') || lowerText.includes('ai') || lowerText.includes('machine learning')) {
    disciplines.push('computer-science');
  }
  if (lowerText.includes('biology') || lowerText.includes('biotech') || lowerText.includes('life science')) {
    disciplines.push('biology');
  }
  if (lowerText.includes('chemistry') || lowerText.includes('chemical')) {
    disciplines.push('chemistry');
  }
  if (lowerText.includes('physics') || lowerText.includes('quantum')) {
    disciplines.push('physics');
  }
  if (lowerText.includes('math') || lowerText.includes('statistic')) {
    disciplines.push('mathematics');
  }
  if (lowerText.includes('engineer')) {
    disciplines.push('engineering');
  }
  if (lowerText.includes('medicine') || lowerText.includes('medical') || lowerText.includes('health')) {
    disciplines.push('medicine');
  }
  if (lowerText.includes('business') || lowerText.includes('management') || lowerText.includes('mba')) {
    disciplines.push('business');
  }
  if (lowerText.includes('econom')) {
    disciplines.push('economics');
  }
  if (lowerText.includes('psychology')) {
    disciplines.push('psychology');
  }
  if (lowerText.includes('law') || lowerText.includes('legal')) {
    disciplines.push('law');
  }

  return disciplines.length > 0 ? disciplines : ['interdisciplinary'];
}

// Fetch RSS feed with CORS proxy
async function fetchWithProxy(url: string): Promise<string | null> {
  for (const proxy of CORS_PROXIES) {
    try {
      const response = await fetch(proxy + encodeURIComponent(url), {
        headers: {
          'Accept': 'application/rss+xml, application/xml, text/xml, */*',
        },
      });
      
      if (response.ok) {
        const text = await response.text();
        if (text && text.includes('<')) {
          return text;
        }
      }
    } catch (error) {
      console.warn(`Proxy ${proxy} failed for ${url}:`, error);
    }
  }
  return null;
}

// Fetch and parse a single RSS feed
export async function fetchRssFeed(source: RssSource): Promise<Article[]> {
  try {
    console.log(`Fetching RSS feed: ${source.name}`);
    
    const xmlText = await fetchWithProxy(source.url);
    if (!xmlText) {
      console.warn(`Failed to fetch: ${source.name}`);
      return [];
    }

    const items = parseXmlToItems(xmlText);
    if (items.length === 0) {
      console.warn(`No items found in: ${source.name}`);
      return [];
    }

    const now = new Date();
    
    return items
      .filter(item => item.title && item.link)
      .slice(0, 20) // Limit to 20 items per feed
      .map((item) => {
        const title = item.title || 'Untitled';
        const description = item.description ? stripHtml(item.description) : '';
        const combinedText = `${title} ${description}`;

        return {
          id: generateId(),
          title,
          summary: description.substring(0, 300) || source.description,
          content: description || `Visit ${item.link} for more details.`,
          category: source.category,
          disciplines: inferDisciplines(combinedText),
          organization: source.organization,
          location: source.location,
          country: source.country,
          url: item.link || source.url,
          sourceId: `rss-${source.name.toLowerCase().replace(/\s+/g, '-')}`,
          eligibility: ['Visit the official link for eligibility details'],
          benefits: ['See posting for details'],
          applicationProcess: `Apply at ${item.link || source.url}`,
          tags: [source.category, source.country.toLowerCase(), source.name.toLowerCase().replace(/\s+/g, '-')],
          isVerified: true,
          isFeatured: false,
          viewCount: Math.floor(Math.random() * 100),
          savedCount: Math.floor(Math.random() * 20),
          createdAt: now,
          updatedAt: now,
          publishedAt: item.pubDate ? new Date(item.pubDate) : now,
        };
      });
  } catch (error) {
    console.error(`Error fetching ${source.name}:`, error);
    return [];
  }
}

// Fetch all India RSS feeds
export async function fetchIndiaFeeds(): Promise<Article[]> {
  console.log('Fetching India RSS feeds...');
  const allArticles: Article[] = [];

  for (const source of INDIA_RSS_FEEDS) {
    try {
      const articles = await fetchRssFeed(source);
      allArticles.push(...articles);
      console.log(`✓ ${source.name}: ${articles.length} items`);
    } catch (error) {
      console.error(`✗ ${source.name}: Failed`);
    }
  }

  return allArticles;
}

// Fetch all international RSS feeds
export async function fetchInternationalFeeds(): Promise<Article[]> {
  console.log('Fetching international RSS feeds...');
  const allArticles: Article[] = [];

  for (const source of INTERNATIONAL_RSS_FEEDS) {
    try {
      const articles = await fetchRssFeed(source);
      allArticles.push(...articles);
      console.log(`✓ ${source.name}: ${articles.length} items`);
    } catch (error) {
      console.error(`✗ ${source.name}: Failed`);
    }
  }

  return allArticles;
}

// Fetch all RSS feeds
export async function fetchAllFeeds(): Promise<Article[]> {
  console.log('Fetching all RSS feeds...');
  const allArticles: Article[] = [];

  for (const source of ALL_RSS_FEEDS) {
    try {
      const articles = await fetchRssFeed(source);
      allArticles.push(...articles);
      console.log(`✓ ${source.name}: ${articles.length} items`);
    } catch (error) {
      console.error(`✗ ${source.name}: Failed`);
    }
  }

  console.log(`Total articles fetched: ${allArticles.length}`);
  return allArticles;
}

// Fetch feeds by category
export async function fetchFeedsByCategory(category: ArticleCategory): Promise<Article[]> {
  const sources = ALL_RSS_FEEDS.filter(s => s.category === category);
  const allArticles: Article[] = [];

  for (const source of sources) {
    try {
      const articles = await fetchRssFeed(source);
      allArticles.push(...articles);
    } catch (error) {
      console.error(`Failed to fetch ${source.name}`);
    }
  }

  return allArticles;
}

// Export for backward compatibility
export async function fetchRealTimeUpdates(): Promise<Article[]> {
  return fetchAllFeeds();
}

// Get list of available feeds
export function getAvailableFeeds(): RssSource[] {
  return ALL_RSS_FEEDS;
}
