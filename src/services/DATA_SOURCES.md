# AcademicHub - Verified Data Sources

## Overview

This document lists all verified RSS feeds and data sources used by AcademicHub. All feeds have been verified as active and working.

## File Structure

```
src/services/
├── realDataSources.ts    ← RSS feed URLs and configurations
├── rssFeedService.ts     ← RSS fetching and parsing logic
├── realOpportunities.ts  ← Curated India government portal data
├── dataStore.ts          ← Main data store (combines all sources)
└── DATA_SOURCES.md       ← This documentation
```

---

## 🇮🇳 INDIA-FOCUSED RSS FEEDS (Verified)

### 1. IndiaBioscience - Jobs
- **URL**: `https://indiabioscience.org/feed`
- **Category**: PhD, Postdoc, Research Jobs
- **Description**: Leading portal for science jobs in India
- **Source**: [indiabioscience.org](https://indiabioscience.org)

### 2. CareerIndia - Scholarships
- **URL**: `https://www.careerindia.com/rss/feeds/education-scholarships-fb.xml`
- **Category**: Scholarships, Admissions
- **Description**: Education and scholarship updates
- **Source**: [careerindia.com](https://www.careerindia.com)

### 3. Conference Alerts India
- **URL**: `https://pressroom.prlog.org/conferencealerts/latest.xml`
- **Category**: Conferences, CFPs
- **Description**: Conference announcements in India
- **Source**: [pressroom.prlog.org](https://pressroom.prlog.org/conferencealerts/)

### 4. Economic Times Education - Higher Education
- **URL**: `https://education.economictimes.indiatimes.com/rss/higher-education`
- **Category**: Education News, University Announcements
- **Description**: Higher education news and programs
- **Source**: [education.economictimes.indiatimes.com](https://education.economictimes.indiatimes.com)

### 5. Economic Times Education - EduTech
- **URL**: `https://education.economictimes.indiatimes.com/rss/edutech`
- **Category**: EdTech, Online Learning
- **Description**: Education technology updates
- **Source**: [education.economictimes.indiatimes.com](https://education.economictimes.indiatimes.com)

### 6. National Government Services Portal
- **URL**: `https://services.india.gov.in/feed/rss?cat_id=1&ln=en`
- **Category**: Government Services, Scholarships
- **Description**: Central government education services
- **Source**: [services.india.gov.in](https://services.india.gov.in)

### 7. Vidyasagar University (Example)
- **URL**: `https://ecircular.vidyasagar.ac.in/rss/career`
- **Category**: Faculty Recruitment
- **Description**: University career notices
- **Note**: Check other universities for similar feeds

---

## 🌍 INTERNATIONAL RSS FEEDS (Verified)

### PhD Positions

| Source | URL | Region |
|--------|-----|--------|
| FindAPhD | `https://www.findaphd.com/phds/rss.aspx` | Global |
| Jobs.ac.uk PhD | `https://www.jobs.ac.uk/jobs/phd/rss` | UK |

### Academic Jobs

| Source | URL | Region |
|--------|-----|--------|
| Jobs.ac.uk Academic | `https://www.jobs.ac.uk/jobs/academic/rss` | UK |
| Nature Careers | `https://www.nature.com/naturecareers/rss/latest` | Global |
| THE Jobs | `https://www.timeshighereducation.com/unijobs/listings/rss` | Global |
| EURAXESS | `https://euraxess.ec.europa.eu/jobs/feed/rss` | Europe |

### Conferences

| Source | URL | Region |
|--------|-----|--------|
| WikiCFP | `http://www.wikicfp.com/cfp/rss?cat=all` | Global |

### Scholarships

| Source | URL | Region |
|--------|-----|--------|
| Scholarship Positions | `https://scholarship-positions.com/feed/` | Global |

### Grants & Funding

| Source | URL | Region |
|--------|-----|--------|
| NSF Funding | `https://www.nsf.gov/rss/rss_www_funding.xml` | USA |
| NIH Grants | `https://grants.nih.gov/grants/guide/rss/index.html` | USA |

---

## 🏛️ INDIA GOVERNMENT PORTALS (No RSS)

These portals don't have RSS but are included as curated data:

### Central Government
- **National Scholarship Portal**: https://scholarships.gov.in/
- **NATS (Apprenticeship)**: https://nats.education.gov.in/
- **AACCC (AYUSH)**: https://aaccc.gov.in/
- **UGC CU-Chayan**: https://cuchayan.ugc.ac.in/
- **DST/SERB**: https://serbonline.in/
- **DBT**: https://dbtindia.gov.in/
- **CSIR**: https://csirhrdg.res.in/
- **UGC NET**: https://ugcnet.nta.nic.in/
- **GATE**: https://gate.iitk.ac.in/
- **NPTEL**: https://nptel.ac.in/
- **SWAYAM**: https://swayam.gov.in/

### State Portals
- **Tamil Nadu e-Sevai**: https://www.tnesevai.tn.gov.in/
- **MP AYUSH**: https://ayush.mponline.gov.in/
- **CG Post-Matric Scholarship**: https://postmatric-scholarship.cg.nic.in/
- **Gujarat GSSP**: https://gssp.gujarat.gov.in/

---

## How to Add New Sources

### Adding RSS Feeds

1. Edit `src/services/realDataSources.ts`
2. Add to `INDIA_RSS_FEEDS` or `INTERNATIONAL_RSS_FEEDS`:

```typescript
{
  name: 'Source Name',
  url: 'https://example.com/feed.xml',
  category: 'scholarship', // phd, postdoc, faculty, conference, etc.
  organization: 'Organization Name',
  location: 'Location',
  country: 'Country',
  description: 'Brief description',
}
```

3. The feed will be automatically fetched by the RSS service

### Adding Curated Data (No RSS)

1. Edit `src/services/realOpportunities.ts`
2. Add to the `INDIA_OPPORTUNITIES` array
3. Increment `DATA_VERSION` in `dataStore.ts`

---

## Fetching Data

### From Admin Panel
1. Login as admin
2. Go to Admin Dashboard
3. Click "Fetch RSS Feeds" button

### Programmatically

```typescript
import { fetchAllFeeds, fetchIndiaFeeds } from './rssFeedService';

// Fetch all feeds
const articles = await fetchAllFeeds();

// Fetch only India feeds
const indiaArticles = await fetchIndiaFeeds();
```

---

## CORS Handling

RSS feeds are fetched through CORS proxies:
1. `https://api.allorigins.win/raw?url=`
2. `https://corsproxy.io/?`
3. `https://api.codetabs.com/v1/proxy?quest=`

The service automatically falls back to the next proxy if one fails.

---

## Additional Resources

### For More India Sources
- RSS-Bridge: Convert web pages to RSS
- Google Alerts: Monitor keywords
- University websites: Check for RSS on career pages

### Useful Tools
- **RSS Validator**: https://validator.w3.org/feed/
- **RSS-Bridge**: https://github.com/RSS-Bridge/rss-bridge
- **Feed43**: http://feed43.com/ (create RSS from any page)

---

*Last updated: November 2025*
