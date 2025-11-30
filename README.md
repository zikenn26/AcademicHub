# AcademicHub - Academic Opportunities Aggregator

A comprehensive web application for discovering PhD positions, faculty jobs, conferences, scholarships, grants, and internships from verified India-specific sources and international academic portals.

![AcademicHub](https://img.shields.io/badge/AcademicHub-v1.0.0-06b6d4?style=for-the-badge)
![React](https://img.shields.io/badge/React-18.3.1-61dafb?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6.2-3178c6?style=for-the-badge&logo=typescript)
![Vite](https://img.shields.io/badge/Vite-5.4.10-646cff?style=for-the-badge&logo=vite)

## 🌟 Features

### For Students & Researchers
- **Browse Opportunities**: Explore verified academic opportunities across multiple categories
- **Advanced Search**: Full-text search with filters for category, discipline, location, and deadline
- **Save & Bookmark**: Save interesting opportunities for later review
- **Personalized Feed**: Get recommendations based on your interests
- **Deadline Tracking**: Never miss a deadline with visual urgency indicators
- **Notifications**: Receive alerts for new opportunities and upcoming deadlines
- **Real-time Data**: Fetch latest opportunities from RSS feeds and verified sources

### For Admins
- **Source Management**: Add, edit, and manage data sources (RSS feeds, APIs)
- **Article Moderation**: Verify and feature articles
- **Analytics Dashboard**: Monitor platform statistics and activity
- **Data Refresh**: Fetch latest data from RSS feeds with one click
- **Bulk Operations**: Manage multiple articles at once

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript
- **Routing**: React Router v6
- **Styling**: Tailwind CSS with custom design system
- **Icons**: Lucide React
- **Date Handling**: date-fns
- **RSS Parsing**: rss-parser
- **Build Tool**: Vite
- **Storage**: In-memory with localStorage persistence

## 🚀 Getting Started

### Prerequisites
- **Node.js** 18+ ([Download here](https://nodejs.org/))
- **npm** (comes with Node.js) or **yarn**

### Installation

1. **Clone or download the repository:**
```bash
cd AcademicHub
```

2. **Install dependencies:**
```bash
npm install
```

3. **Start the development server:**
```bash
npm run dev
```

4. **Open your browser:**
   - Navigate to [http://localhost:5173](http://localhost:5173)
   - The app will automatically reload when you make changes

### Build for Production

```bash
# Build the project
npm run build

# Preview the production build
npm run preview
```

## 📁 Project Structure

```
AcademicHub/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── articles/       # Article-related components
│   │   ├── filters/        # Filter components
│   │   ├── layout/         # Layout components (Header, Footer)
│   │   └── ui/             # Generic UI components (Buttons, Cards, etc.)
│   ├── constants/          # App constants and configurations
│   ├── contexts/           # React contexts (Auth, Notifications)
│   ├── pages/              # Page components
│   │   ├── admin/          # Admin panel pages
│   │   ├── auth/           # Login and Register pages
│   │   └── dashboard/      # User dashboard pages
│   ├── services/           # Data services
│   │   ├── dataStore.ts    # Main data store with CRUD operations
│   │   ├── realDataSources.ts  # RSS feed configurations
│   │   ├── rssFeedService.ts   # RSS feed fetching and parsing
│   │   └── realOpportunities.ts # Curated verified opportunities
│   ├── types/              # TypeScript type definitions
│   └── utils/              # Helper functions
├── public/                 # Static assets
├── index.html             # HTML entry point
├── package.json           # Dependencies and scripts
├── tsconfig.json          # TypeScript configuration
├── vite.config.ts        # Vite configuration
└── tailwind.config.js     # Tailwind CSS configuration
```

## 🔐 Demo Credentials

### Regular User
- **Email**: `demo@academichub.com`
- **Password**: `demo123`

### Admin User
- **Email**: `admin@academichub.com`
- **Password**: `admin123`

> **Note**: You can also register a new account with any email and password.

## 📊 Data Sources

### India-Specific Sources
The platform uses verified India-specific academic sources including:

- **Government Portals**: National Government Services Portal, State education portals
- **IndiaBioscience**: Science jobs and PhD positions in India
- **CareerIndia**: Education and scholarship feeds
- **Conference Alerts India**: Indian conference listings
- **Economic Times Education**: Higher education news and updates
- **University Portals**: IITs, IISc, TIFR, and other premier institutes

### International Sources
- **FindAPhD**: Global PhD positions
- **Nature Careers**: Academic job listings
- **Times Higher Education**: University jobs
- **EURAXESS**: European research opportunities
- **WikiCFP**: Conference call for papers
- **Scholarship Positions**: Global scholarships
- **NSF, NIH**: Research grants and fellowships

### RSS Feed Integration
The platform can fetch real-time data from RSS feeds. To refresh data:
1. Login as admin
2. Go to Admin Dashboard
3. Click "Refresh Data" button

## 🎨 Design System

### Colors
- **Primary**: Teal/Cyan (#06b6d4)
- **Accent**: Amber/Gold (#f59e0b)
- **Surface**: Slate tones (#0f172a, #1e293b)
- **Success**: Emerald (#10b981)
- **Warning**: Orange (#f59e0b)
- **Error**: Rose (#ef4444)

### Typography
- **Display Font**: Outfit (Google Fonts)
- **Body Font**: DM Sans (Google Fonts)
- **Mono Font**: JetBrains Mono

## 📝 Key Features Explained

### Article Categories
- **PhD Positions**: Doctoral programs and research positions
- **Postdoctoral Positions**: Postdoc fellowships and research positions
- **Faculty Jobs**: Teaching and research faculty positions
- **Conferences**: Academic conferences and workshops
- **Scholarships**: Student scholarships and financial aid
- **Grants**: Research grants and funding opportunities
- **Internships**: Research internships and summer programs
- **Fellowships**: Research fellowships and awards

### Disciplines
Computer Science, Engineering, Physics, Mathematics, Biology, Chemistry, Medicine, Economics, Business, Social Sciences, Humanities, Arts, Law, Education, Environmental Science, and Interdisciplinary.

### Filtering & Search
- Filter by category, discipline, location, deadline
- Full-text search across titles, descriptions, and content
- Sort by relevance, date, deadline, or popularity
- Save filter preferences

## 🔄 Data Persistence

The app uses an in-memory data store with localStorage persistence:
- Articles and metadata persist across browser sessions
- User preferences and saved items are maintained
- Data versioning ensures fresh data on updates
- Data can be reset via the admin panel

## 📱 Responsive Design

The app is fully responsive with optimized layouts for:
- **Desktop** (1024px+): Full sidebar, multi-column layouts
- **Tablet** (768px - 1023px): Collapsible sidebar, optimized cards
- **Mobile** (< 768px): Stacked layout, mobile navigation

## 🧪 Development

### Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

### Code Structure
- **Components**: Reusable, composable React components
- **Pages**: Route-level page components
- **Services**: Business logic and data management
- **Types**: TypeScript interfaces and types
- **Utils**: Helper functions and utilities

## 🚧 Future Enhancements

- [ ] Real backend with database integration (PostgreSQL/MongoDB)
- [ ] Email notification delivery
- [ ] OAuth authentication (Google, GitHub)
- [ ] Advanced analytics and reporting
- [ ] Multi-language support
- [ ] Mobile app (React Native)
- [ ] API endpoints for third-party integrations
- [ ] Automated data fetching with cron jobs
- [ ] User profiles and portfolios
- [ ] Application tracking system

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

MIT License - feel free to use this project for your own purposes.

See [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Data Sources**: All RSS feeds and data sources are publicly available and properly attributed
- **Icons**: [Lucide React](https://lucide.dev/)
- **Fonts**: Google Fonts (Outfit, DM Sans)
- **Build Tool**: [Vite](https://vitejs.dev/)

## 📞 Support

For issues, questions, or suggestions:
- Open an issue on GitHub
- Contact: [Your Email]

---

**Built with ❤️ for researchers and students worldwide**

*Last Updated: November 2025*
