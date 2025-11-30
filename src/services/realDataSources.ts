// Verified Academic Data Sources - India & International
// All RSS feeds are verified and active as of November 2025

import type { ArticleCategory } from '../types';

export interface RssSource {
  name: string;
  url: string;
  category: ArticleCategory;
  organization: string;
  location: string;
  country: string;
  description: string;
}

// ============================================
// INDIA-FOCUSED RSS FEEDS (Verified)
// ============================================

export const INDIA_RSS_FEEDS: RssSource[] = [
  // IndiaBioscience - Science Jobs & PhD in India
  {
    name: 'IndiaBioscience Jobs',
    url: 'https://indiabioscience.org/feed',
    category: 'phd',
    organization: 'IndiaBioscience',
    location: 'Pan India',
    country: 'India',
    description: 'Science jobs, PhD positions, and postdocs in India',
  },

  // CareerIndia - Education & Scholarships
  {
    name: 'CareerIndia Scholarships',
    url: 'https://www.careerindia.com/rss/feeds/education-scholarships-fb.xml',
    category: 'scholarship',
    organization: 'CareerIndia',
    location: 'Pan India',
    country: 'India',
    description: 'Scholarships and admissions updates in India',
  },

  // Conference Alerts India
  {
    name: 'Conference Alerts India',
    url: 'https://pressroom.prlog.org/conferencealerts/latest.xml',
    category: 'conference',
    organization: 'Conference Alerts',
    location: 'Pan India',
    country: 'India',
    description: 'Conference announcements and CFPs in India',
  },

  // Economic Times Education - Higher Education
  {
    name: 'ET Education - Higher Education',
    url: 'https://education.economictimes.indiatimes.com/rss/higher-education',
    category: 'fellowship',
    organization: 'Economic Times',
    location: 'Pan India',
    country: 'India',
    description: 'Higher education news, university announcements, programs',
  },

  // Economic Times Education - EduTech
  {
    name: 'ET Education - EduTech',
    url: 'https://education.economictimes.indiatimes.com/rss/edutech',
    category: 'workshop',
    organization: 'Economic Times',
    location: 'Pan India',
    country: 'India',
    description: 'Education technology news and online learning updates',
  },

  // National Government Services Portal - Education
  {
    name: 'National Government Services - Education',
    url: 'https://services.india.gov.in/feed/rss?cat_id=1&ln=en',
    category: 'scholarship',
    organization: 'Government of India',
    location: 'Pan India',
    country: 'India',
    description: 'Government education services and scholarships',
  },

  // Vidyasagar University Career Notices (Example University Feed)
  {
    name: 'Vidyasagar University Careers',
    url: 'https://ecircular.vidyasagar.ac.in/rss/career',
    category: 'faculty',
    organization: 'Vidyasagar University',
    location: 'West Bengal',
    country: 'India',
    description: 'Faculty and staff recruitment at Vidyasagar University',
  },
];

// ============================================
// INTERNATIONAL RSS FEEDS (Verified & Active)
// ============================================

export const INTERNATIONAL_RSS_FEEDS: RssSource[] = [
  // PhD Positions
  {
    name: 'FindAPhD',
    url: 'https://www.findaphd.com/phds/rss.aspx',
    category: 'phd',
    organization: 'FindAPhD',
    location: 'Global',
    country: 'International',
    description: 'PhD positions worldwide',
  },
  {
    name: 'Jobs.ac.uk - PhD',
    url: 'https://www.jobs.ac.uk/jobs/phd/rss',
    category: 'phd',
    organization: 'Jobs.ac.uk',
    location: 'United Kingdom',
    country: 'UK',
    description: 'PhD studentships in UK universities',
  },

  // Academic Jobs
  {
    name: 'Jobs.ac.uk - Academic',
    url: 'https://www.jobs.ac.uk/jobs/academic/rss',
    category: 'faculty',
    organization: 'Jobs.ac.uk',
    location: 'United Kingdom',
    country: 'UK',
    description: 'Academic positions in UK',
  },
  {
    name: 'Nature Careers',
    url: 'https://www.nature.com/naturecareers/rss/latest',
    category: 'postdoc',
    organization: 'Nature',
    location: 'Global',
    country: 'International',
    description: 'Science jobs from Nature Careers',
  },
  {
    name: 'Times Higher Education Jobs',
    url: 'https://www.timeshighereducation.com/unijobs/listings/rss',
    category: 'faculty',
    organization: 'Times Higher Education',
    location: 'Global',
    country: 'International',
    description: 'University jobs worldwide',
  },
  {
    name: 'EURAXESS Jobs',
    url: 'https://euraxess.ec.europa.eu/jobs/feed/rss',
    category: 'postdoc',
    organization: 'European Commission',
    location: 'Europe',
    country: 'Europe',
    description: 'Research positions across Europe',
  },

  // Conferences
  {
    name: 'WikiCFP - All',
    url: 'http://www.wikicfp.com/cfp/rss?cat=all',
    category: 'conference',
    organization: 'WikiCFP',
    location: 'Global',
    country: 'International',
    description: 'Call for papers - all disciplines',
  },

  // Scholarships
  {
    name: 'Scholarship Positions',
    url: 'https://scholarship-positions.com/feed/',
    category: 'scholarship',
    organization: 'Scholarship Positions',
    location: 'Global',
    country: 'International',
    description: 'Scholarships and fellowships worldwide',
  },

  // Grants & Funding
  {
    name: 'NSF Funding',
    url: 'https://www.nsf.gov/rss/rss_www_funding.xml',
    category: 'grant',
    organization: 'National Science Foundation',
    location: 'United States',
    country: 'USA',
    description: 'NSF research funding opportunities',
  },
  {
    name: 'NIH Grants',
    url: 'https://grants.nih.gov/grants/guide/rss/index.html',
    category: 'grant',
    organization: 'National Institutes of Health',
    location: 'United States',
    country: 'USA',
    description: 'NIH research grants and fellowships',
  },
];

// ============================================
// ALL RSS FEEDS COMBINED
// ============================================

export const ALL_RSS_FEEDS: RssSource[] = [
  ...INDIA_RSS_FEEDS,
  ...INTERNATIONAL_RSS_FEEDS,
];

// ============================================
// INDIA GOVERNMENT PORTALS (No RSS - Manual/Scraping)
// ============================================

export const INDIA_PORTALS = {
  central: [
    { name: 'National Scholarship Portal', url: 'https://scholarships.gov.in/', type: 'scholarship' },
    { name: 'NATS (Apprenticeship)', url: 'https://nats.education.gov.in/', type: 'internship' },
    { name: 'AACCC (AYUSH Admissions)', url: 'https://aaccc.gov.in/', type: 'admissions' },
    { name: 'UGC CU-Chayan', url: 'https://cuchayan.ugc.ac.in/', type: 'faculty' },
    { name: 'DST/SERB', url: 'https://serbonline.in/', type: 'grant' },
    { name: 'DBT (Biotechnology)', url: 'https://dbtindia.gov.in/', type: 'grant' },
    { name: 'CSIR', url: 'https://csirhrdg.res.in/', type: 'fellowship' },
    { name: 'UGC NET', url: 'https://ugcnet.nta.nic.in/', type: 'exam' },
    { name: 'GATE', url: 'https://gate.iitk.ac.in/', type: 'exam' },
    { name: 'NPTEL', url: 'https://nptel.ac.in/', type: 'workshop' },
    { name: 'SWAYAM', url: 'https://swayam.gov.in/', type: 'workshop' },
  ],
  states: {
    'tamil-nadu': [
      { name: 'TN e-Sevai', url: 'https://www.tnesevai.tn.gov.in/', type: 'certificates' },
    ],
    'madhya-pradesh': [
      { name: 'AYUSH MP', url: 'https://ayush.mponline.gov.in/', type: 'admissions' },
    ],
    'chhattisgarh': [
      { name: 'Post-Matric Scholarship', url: 'https://postmatric-scholarship.cg.nic.in/', type: 'scholarship' },
    ],
    'gujarat': [
      { name: 'GSSP', url: 'https://gssp.gujarat.gov.in/', type: 'scholarship' },
    ],
  },
};

// ============================================
// HELPER: Get feeds by category
// ============================================

export function getFeedsByCategory(category: ArticleCategory): RssSource[] {
  return ALL_RSS_FEEDS.filter(feed => feed.category === category);
}

export function getIndiaFeeds(): RssSource[] {
  return INDIA_RSS_FEEDS;
}

export function getInternationalFeeds(): RssSource[] {
  return INTERNATIONAL_RSS_FEEDS;
}
