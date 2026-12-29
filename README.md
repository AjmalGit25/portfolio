# Md Ajmal Hussain — Personal Portfolio

A full-stack MERN portfolio website showcasing projects, skills, experience, certifications, and coding activity. Built with React, Node.js, Express, MongoDB, and Tailwind CSS, with an AI-powered chatbot, visitor analytics, and contact functionality.

🌐 **Live:** [ajmalhussain.in](https://ajmalhussain.in/?ref=GitHubReadme)

---

## Features

- **Intro animation** — plays once per session on first visit
- **AI Chatbot** — powered by Google Gemini, answers questions about Ajmal
- **Visitor analytics** — tracks unique visitors with device, browser, OS, and geolocation data via ipinfo.io; sends email + WhatsApp notifications on new visits
- **Contact form** — validated with Zod, emails delivered via Resend
- **LeetCode stats** — live solved problem counts fetched from the LeetCode API
- **GitHub profile** — live follower count and top repositories
- **Achievement modal** — appears once per session after 20 seconds
- **UI themes** — Blue and Emerald themes switchable from the sidebar
- **Scroll-reveal & entrance animations** — custom CSS keyframe animations
- **Animated counter** — visitor count animates on load
- **Fully responsive** — mobile sidebar modal + desktop fixed sidebar
- **SEO** — sitemap, robots.txt, Google Search Console integration, optimized metadata

---

## Pages

| Route | Page | Description |
|---|---|---|
| `/` | Home | Hero section with typewriter effect and tech stack |
| `/about` | About | Bio, technical expertise, FAQs, LeetCode stats, visitor count, coding & social platforms |
| `/skills` | Skills | Core stack, Cloud & DevOps, tools, familiar, and exploring skills |
| `/experience` | Experience | Professional experience timeline |
| `/education` | Education | Academic background timeline |
| `/projects` | Projects | Project cards with full case study modal (images, features, architecture) |
| `/github` | GitHub | GitHub profile stats, streak, and top repositories |
| `/achievements` | Achievements | Certifications and awards with image carousel modal |
| `/contact` | Contact | Contact form, social links, resume download |
| `*` | 404 | Not found page |

---

## Tech Stack

### Frontend
| Technology | Purpose |
|---|---|
| React 19 + Vite | UI framework and build tool |
| Tailwind CSS v4 | Utility-first styling |
| React Router DOM v7 | Client-side routing |
| Axios | HTTP client |
| React Icons | Icon library |
| React Markdown | Render markdown in chatbot messages |

### Backend
| Technology | Purpose |
|---|---|
| Node.js + Express 5 | REST API server |
| MongoDB + Mongoose | Database and ODM |
| Google Gemini API (`@google/genai`) | AI chatbot responses |
| Resend | Transactional email delivery |
| Zod | Request validation |
| UA-Parser-JS | User agent parsing for visitor analytics |
| ipinfo.io | IP geolocation for visitor tracking |
| dotenv | Environment variable management |
| CORS | Cross-origin request handling |

---

## Project Structure

```
Portfolio/
├── frontend/
│   ├── config/
│   │   └── api.js                  # Backend URL config
│   ├── public/
│   │   ├── certificates/           # Achievement certificate images
│   │   ├── profiles/               # Profile photos
│   │   ├── ResumeAjmal.pdf
│   │   ├── sitemap.xml
│   │   └── robots.txt
│   └── src/
│       ├── assets/projects/        # Project screenshot images
│       ├── components/
│       │   ├── AchievementModal/   # Session-based achievement popup
│       │   ├── AIChatbot/          # Floating Gemini-powered chatbot
│       │   ├── Intro/              # First-visit intro animation
│       │   ├── Counter.jsx         # Animated number counter
│       │   ├── Footer.jsx
│       │   ├── ImageCarousel.jsx   # Auto-sliding image carousel
│       │   ├── OneTimeTypewriter.jsx
│       │   ├── ScrollToTop.jsx
│       │   └── Typewriter.jsx      # Looping typewriter effect
│       ├── data/                   # Static data for all sections
│       │   ├── about.js
│       │   ├── achievements.js
│       │   ├── contact.js
│       │   ├── experiences.js
│       │   ├── github.js
│       │   ├── projects.js
│       │   └── skills.js
│       ├── pages/
│       │   ├── About.jsx
│       │   ├── Achievements.jsx
│       │   ├── Contact.jsx
│       │   ├── Education.jsx
│       │   ├── Experience.jsx
│       │   ├── Github.jsx
│       │   ├── Home.jsx
│       │   ├── NotFound.jsx
│       │   ├── Projects.jsx
│       │   ├── Sidebar.jsx
│       │   └── Skills.jsx
│       ├── App.jsx                 # Root layout, visitor tracking, intro, modal
│       ├── ThemeContext.jsx        # Blue / Emerald theme context
│       └── main.jsx
│
└── backend/
    ├── config/
    │   ├── db.js                   # MongoDB connection
    │   ├── geminiAI.js             # Gemini client setup
    │   ├── openAI.js               # OpenAI client (unused/fallback)
    │   └── localAI.js              # Rule-based fallback AI
    ├── controllers/
    │   ├── ai.controller.js        # Chatbot message handler
    │   ├── email.controller.js     # Contact form handler
    │   └── visitor.controller.js   # Visitor store & count
    ├── data/
    │   └── portfolioContext.js     # Gemini system instructions
    ├── models/
    │   └── visitor.model.js        # Visitor Mongoose schema
    ├── routes/
    │   ├── ai.routes.js
    │   ├── email.routes.js
    │   └── visitor.routes.js
    ├── services/
    │   ├── email.service.js        # Resend email service
    │   └── whatsapp.service.js     # WhatsApp notification service
    └── server.js
```

---

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/v1/visitors` | Get unique visitor count |
| `POST` | `/api/v1/visitors` | Store/update visitor data |
| `POST` | `/api/v1/email` | Send contact form email |
| `POST` | `/api/v1/ai/chat` | Send message to AI chatbot |

---

## Getting Started

### Prerequisites
- Node.js 18+
- MongoDB instance (local or Atlas)
- Gemini API key
- Resend API key
- ipinfo.io token

### 1. Clone the repository

```bash
git clone https://github.com/AjmalGit25/portfolio.git
cd portfolio
```

### 2. Backend setup

```bash
cd backend
npm install
```

Create `backend/.env`:

```env
PORT=5000
MONGO_URI=<your_mongodb_connection_string>
GEMINI_API_KEY=<your_gemini_api_key>
RESEND_API_KEY=<your_resend_api_key>
IPINFO_TOKEN=<your_ipinfo_token>
FRONTEND_URLS=http://localhost:5173
```

```bash
npm run dev
```

### 3. Frontend setup

```bash
cd frontend
npm install
```

Create `frontend/.env`:

```env
VITE_BACKEND_URL=http://localhost:5000
```

```bash
npm run dev
```

---

## Deployment

| Service | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | MongoDB Atlas |

---

## License

[ISC](./LICENSE)

---

<p align="center">Designed & Developed by <strong>Md Ajmal Hussain</strong> ❤️</p>
<p align="center"><img src="https://readme-typing-svg.demolab.com?font=Georgia&size=15&pause=99999&color=C86464&center=true&vCenter=true&width=200&height=25&lines=Zoya+❤️" alt="Zoya ❤️" /></p>
