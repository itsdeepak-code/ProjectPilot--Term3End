# PitchDeck Pro: The Roasting Hub 🔥

## Problem Statement

Entrepreneurs and indie-hackers often build applications in a silo. Validating an idea, testing Minimum Viable Products, and getting honest feedback is one of the hardest initial barriers to success. 

**PitchDeck Pro (The Roasting Hub)** solves this by providing an open community where founders can publish their project pitches and receive critical, categorized "roasts" (UI/UX, Market Fit, Pricing) from their peers securely. 

---

## Tech Stack Overview

- **Frontend Framework**: React 18+ (via Vite Compiler)
- **Routing**: React Router DOM (v7)
- **Styling**: Tailwind CSS v4 
- **Backend as a Service**: Supabase (PostgreSQL)
- **Storage**: Supabase Storage Buckets
- **Global States**: React Context API
- **User Experience**: `react-hot-toast` & Custom Skeletons

---

## Architecture Highlight

### The Context API & Hook Security
Instead of prop-drilling authentication rules into every route, we defined a singleton architectural loop:
1. `AuthContext.jsx` acts as the master listener utilizing `supabase.auth.onAuthStateChange`.
2. App data defaults into `createContext()` exposing variables like `user` and `session`.
3. An intermediary wrapper `<ProtectedRoute />` selectively reads the context and routes unauthenticated traffic out.
4. Custom hooks like `useProjectForm.js` and `useUpvote.js` tap directly into `useAuth()` to verify payload legitimacy before dispatching any `INSERT` queries locally. 

### Performance Optimizations
- **`React.lazy` & `<Suspense>`**: All core workflow routes (`/project/:id`, `/create`, `/profile`) are dynamically imported, massively reducing the initial JavaScript compilation bundle parsed by the browser. 
- **`React.memo`**: `ProjectCard.jsx` instances are wrapped in memoization logic, forcing React to bypass reconciliation during global dashboard search filtering.
- **`useMemo`**: The Dashboard's search array is strictly memoized, removing expensive repeated O(n) `.filter()` mappings on every keystroke. 

---

## Setup Instructions

1. Clone or download this directory.
2. Ensure you are using a modern `Node.js` environment. 
3. Perform a blanket dependency installation:
```bash
npm install
```
4. Create a file in the root directory named `.env.local`. Inject the following Supabase credentials provided in your project settings:
```env
VITE_SUPABASE_URL=your_unique_url
VITE_SUPABASE_ANON_KEY=your_unique_key
```
5. Deploy the backend SQL Script provided in our internal implementation plans to your Supabase SQL Editor to construct the `projects`, `feedbacks`, Storage, and RLS tables. 
6. Spin up the Vite compiler:
```bash
npm run dev
```

---

> Built with ❤️ by Deepak Ambawata  
> Batch Year: 2029 
