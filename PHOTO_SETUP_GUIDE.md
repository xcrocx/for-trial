# For Luv ❤️ — Photo, Audio & Deployment Guide

Everything customizable lives in one file: **`src/data/birthdayContent.ts`**.

---

## 1. Replacing Placeholder Photos

Placeholder images are already wired so the site works cleanly with zero broken paths.

To add your real photographs of Deepa:

1. **Hero & Reveal Photos** → drop images into `public/images/hero/`:
   - `reveal-portrait.jpg` (shown in the `"FINALLY! Happy 19th Birthday, Luv!"` screen)
   - `hero-featured.jpg` (main Polaroid on the Hero section)
   - `girl-01.jpg` through `girl-09.jpg` (the 9 Polaroids in *"First of all... LOOK AT YOU."*)

2. **60 Gallery Photos** → drop 10 images per folder into:
   - `public/images/gallery/collection-1/` (`THE GIRL HERSELF`)
   - `public/images/gallery/collection-2/` (`THAT SMILE`)
   - `public/images/gallery/collection-3/` (`THE PRETTY LITTLE MOMENTS`)
   - `public/images/gallery/collection-4/` (`THE SILLY SIDE`)
   - `public/images/gallery/collection-5/` (`MEMORIES`)
   - `public/images/gallery/collection-6/` (`JUST YOU, LUV`)

3. **Final Surprise Photo** → drop your favourite image into:
   - `public/images/final/final-surprise.jpg`

4. Update the matching `.svg` extensions to `.jpg` (or `.png` / `.webp`) in **`src/data/birthdayContent.ts`**.

---

## 2. Adding Your Music & Voice Recording

Replace these two files while keeping the exact filenames:
- `public/audio/background-music.mp3` — your chosen background song
- `public/audio/birthday-voice.mp3` — your personal birthday voice recording

*(Until replaced, the site gracefully uses built-in placeholder audio so there are no browser errors.)*

---

## 3. Testing the Midnight Countdown Before Nov 29

1. Open `src/data/birthdayContent.ts`.
2. Temporarily change `targetDateIso` to 2 minutes in the future in IST, e.g.:
   ```ts
   targetDateIso: '2026-11-28T23:58:00+05:30',
   ```
3. Run `npm run dev` and watch the countdown reach `00:00:00` — the box will automatically glow, untie its ribbon, open, burst with confetti, and transition into `"FINALLY! Happy 19th Birthday, Luv! ❤️"`.
4. **Important:** Restore `targetDateIso: '2026-11-29T00:00:00+05:30'` before deploying!

---

## 4. Deploying to Vercel or Netlify

```bash
npm run build
```

Deploy the repository to Vercel (`vercel.json` is already configured) or Netlify (`dist/` output directory).
