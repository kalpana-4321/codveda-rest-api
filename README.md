# GitPulse — REST API Integration (Task 2)

A responsive single-page web application built with **React 19 + Vite 8** that dynamically fetches, searches, and filters public GitHub data using the **GitHub REST API**.

## Internship Task Requirements Fulfilled

- **REST API Integration**: Communicates with GitHub REST API (`/users`, `/users/{user}/repos`, `/search/repositories`).
- **Dynamic Content**: Displays user profiles, repositories, stars, forks, language badges, and topics dynamically based on user input.
- **Search & Filter Functionality**:
  - Dual Search Mode: Search **GitHub User Profiles** or **Public Repositories**.
  - Language Filtering (JavaScript, TypeScript, Python, HTML, CSS, C++, Rust, etc.).
  - Sorting Options (Most Stars, Recently Updated, Most Forks).
- **Performance Optimization**: Custom `useDebounce` hook (450ms delay) to prevent excessive API requests while typing.
- **Loading & Error Handling**:
  - Skeleton shimmer UI loaders while fetching data.
  - Graceful 404 "User / Repo Not Found" and rate-limit error handling with retry functionality.
- **Adaptive Theme Engine**: Supports pure white Light Mode and Dark Mode using CSS custom variables.

## Tech Stack

- **React 19**
- **Vite 8**
- **Lucide React** (Icons)
- **Framer Motion** (Smooth Card Motion)
- **Plain CSS** (CSS Variables & Responsive Layouts)

## Getting Started

```bash
npm install
npm run dev       # Start local server at http://localhost:5173
npm run build     # Production build -> dist/
npm run preview   # Preview production build
```

## Deployment Guide (Vercel / Netlify)

Includes `vercel.json` catch-all configuration for single-command deployment:

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

1. Push this project to GitHub.
2. Import repository in **Vercel** or **Netlify**.
3. Framework Preset: **Vite** (Build command: `npm run build`, Output directory: `dist`).
4. Deploy!
