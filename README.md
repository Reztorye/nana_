# Nana

A personal interactive site: scroll intro, inside-joke quiz, and a dedicated Nana page with official reasons, time-together counter, music, and a volume launcher easter egg.

## Stack

- React 18 + Vite
- Tailwind CSS
- Framer Motion
- i18next (10 languages)
- Supabase (quiz response storage)
- Deploy via GitHub Pages (`gh-pages`)

## Setup

```bash
npm install
```

Create a `.env` in the project root (if you use Supabase):

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

Without these variables the app still runs; quiz answers simply skip the database save.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Local dev server |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview the production build |
| `npm run deploy` | Build + publish `dist/` to GitHub Pages |

## Routes

| Path | What it is |
|------|------------|
| `/` (`#/`) | Scroll intro + quiz gate |
| `/nana` (`#/nana`) | The Nana page |

Routing uses `HashRouter` so GitHub Pages works without server rewrites.

## Notes

- **Volume control:** quick tap mutes/unmutes; hold charges the launcher and releases a bullet that sets volume by landing position (mouse + touch).
- **Audio:** browsers may block autoplay; the Nana page shows a “tap to play” control when needed.
- **Languages:** EN, PT, ES, FR, IT, DE, JA, KO, ZH, AR (switcher in the top-right).
