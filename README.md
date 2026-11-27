# 30 Days Before Your Day

A premium, mobile-first romantic birthday story built with Next.js, TypeScript, Tailwind CSS, Framer Motion, and Lucide icons.

## Demo passcode

The site opens at `/login`. Use `0000` to enter. Access is remembered for the current browser tab session.

This is a simple front-end surprise gate, not security: the passcode is in client-side code and should not protect private information.

## Personalize

Edit `src/data/website-content.ts` for names, birthday date, the apology letter, memory photos and captions, appreciation messages, 30-day surprises, promises, and birthday content.

Keep dates in ISO format, for example `2026-12-27T00:00:00`. Daily items use their own `unlockDate` values.

## Add photos

Place photos in:

- `public/images/memories/`
- `public/images/gallery/`
- `public/images/backgrounds/`

The five supplied photos are used in both the scrapbook and birthday gallery. Update their image paths and captions in `src/data/website-content.ts`. Missing files display graceful visual fallbacks.

## Run

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Build

```bash
npm run build
npm start
```
