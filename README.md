# BlogSpace — Angular Frontend

A complete Angular 21 frontend for the BlogSpace blog platform, connected to the deployed Vercel backend.

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm 9+
- Angular CLI 17+

### Installation

```bash
# 1. Install Angular CLI globally (if not already installed)
npm install -g @angular/cli

# 2. Install project dependencies
npm install

# 3. Start the development server
ng serve

# 4. Open in browser
# http://localhost:4200
```

---

## 🏗️ Project Structure

```
src/
├── app/
│   ├── core/
│   │   ├── guards/
│   │   │   └── auth.guard.ts          # authGuard + guestGuard (functional)
│   │   ├── interceptors/
│   │   │   └── auth.interceptor.ts    # Attaches Bearer token to all requests
│   │   └── services/
│   │       ├── auth.service.ts        # Login, Register, Logout, localStorage
│   │       └── post.service.ts        # All article CRUD API calls
│   ├── features/
│   │   ├── auth/
│   │   │   ├── login/                 # /login page
│   │   │   └── register/              # /register page
│   │   ├── articles/                  # /articles — article feed page
│   │   └── editor/                    # /editor — create/edit article
│   └── shared/
│       └── models/
│           ├── user.model.ts          # User, AuthResponse interfaces
│           └── post.model.ts          # Post, PostsResponse interfaces
├── environments/
│   ├── environment.ts                 # Dev config (API URL)
│   └── environment.prod.ts            # Prod config
└── styles.css                         # Global design system
```

---

## 🌐 API Configuration

The backend URL is set in `src/environments/environment.ts`:

```ts
export const environment = {
  production: false,
  apiUrl: 'https://blog-system-main.vercel.app/api/v1'
};
```

---

## 📋 Features

### Authentication
- Register with username, email, password
- Login with email and password
- Logout clears localStorage and redirects to `/login`
- JWT token stored in `localStorage` as `blog_token`
- User object stored as `blog_user`

### Articles
- All users can view articles (authenticated users see their feed)
- Manager role sees all posts via `GET /posts`
- Regular users see their feed via `GET /posts/me`
- Authenticated users can create articles with optional image uploads
- Authors can edit and delete only their own articles
- Manager role can edit/delete all articles

### Route Protection
| Route | Guard | Behaviour |
|-------|-------|-----------|
| `/login` | guestGuard | Redirects logged-in users to `/articles` |
| `/register` | guestGuard | Redirects logged-in users to `/articles` |
| `/editor` | authGuard | Redirects unauthenticated users to `/login` |
| `/articles` | none | Public |

---

## 🔧 Build for Production

```bash
ng build --configuration=production
```

Output goes to `dist/blog-frontend/browser/`. Deploy that folder to any static host (Vercel, Netlify, etc.).

For Vercel, add a `vercel.json` at the project root:

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Angular 21 | Framework (standalone components) |
| Angular Signals | Reactive state management |
| Angular Router | Routing + lazy loading |
| Reactive Forms | Form handling + validation |
| HttpClient | API communication |
| Functional Interceptors | Token injection |
| Functional Guards | Route protection |
| CSS Custom Properties | Design system theming |
