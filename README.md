# PeopleHub — Professional User Dashboard

A clean, professional React dashboard that fetches and displays user data from the JSONPlaceholder API.

## Features

- **Top navigation bar** with brand, badge and admin profile pill
- **4 stat cards** — Total Users, Showing, Cities, Companies
- **Search** users by name (case-insensitive, live)
- **Filter** by city via dropdown
- **User cards** with avatar initials, email, phone, website, city badge
- **Profile modal** with Contact, Location and Company sections
- **Loading spinner** with status text
- **Error handling** with Retry button
- **Empty state** when no results match
- **Responsive** — works on mobile and desktop
- **CSS Modules** — scoped styles per component

## Getting Started

### Prerequisites
- Node.js 16+

### Install & Run

```bash
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

### Production Build

```bash
npm run build
npm run preview
```

## Folder Structure

```
src/
 ├── components/
 │    ├── Icons.jsx              # All SVG icon components
 │    ├── Topbar.jsx             # Top navigation bar
 │    ├── Topbar.module.css
 │    ├── StatsBar.jsx           # 4-column stats row
 │    ├── StatsBar.module.css
 │    ├── SearchBar.jsx          # Search input with icon
 │    ├── SearchBar.module.css
 │    ├── CityFilter.jsx         # City dropdown filter
 │    ├── CityFilter.module.css
 │    ├── UserCard.jsx           # Individual user card
 │    ├── UserCard.module.css
 │    ├── UserModal.jsx          # Full profile modal
 │    └── UserModal.module.css
 ├── pages/
 │    ├── Dashboard.jsx          # Main page + state management
 │    └── Dashboard.module.css
 ├── App.jsx
 ├── main.jsx
 └── index.css
```

## Tech Stack

- React 18 (Functional Components + Hooks)
- Vite 5
- CSS Modules (scoped, no class name collisions)
- JSONPlaceholder API
