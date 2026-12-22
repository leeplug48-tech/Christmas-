# LEE TECH | Litany of Gratitude

A festive LEE TECH Christmas and New Year greeting site with short personalized links, synthesized Web Audio Christmas medley, themes, snowfall, and database-backed surprise greetings.

## Deploy on Vercel

1. Import this repository at https://vercel.com/new.
2. Use **Other** as the framework preset with no build command.
3. Ensure the MongoDB Atlas integration is connected to the Vercel project.
4. Confirm the Vercel environment variable `MONGODB_URI` exists for **Production** (and Preview if desired). The optional `MONGODB_DB` variable defaults to `leetech_christmas`.
5. Deploy or redeploy after adding the environment variables.

The MongoDB integration should provide the connection string. Never put the MongoDB URI in `index.html` or expose it to browser code.

## Files

- `index.html`: the single-page frontend with embedded CSS and JavaScript
- `api/greetings.js`: Vercel serverless API for creating and reading greetings
- `package.json`: MongoDB Node driver dependency
- `leetech-logo.png`: LEE TECH logo with an embedded gold fallback badge
- `favicon.svg`: branded browser icon
- `og-image.png`: 1200×630 social preview image
- `vercel.json`: short-route rewrite so `/Aisha` loads the frontend

## Christmas audio

The site synthesizes a continuous three-song medley in the browser using Web Audio only: **We Wish You a Merry Christmas**, **Jingle Bells**, and **Silent Night**. It starts automatically where permitted and starts on the first tap or other browser-approved interaction when autoplay is blocked. Music Box, Bell Choir, and Warm Chimes presets remain available.

## Personalized greetings

The builder stores a greeting through `POST /api/greetings` and returns a short route such as `https://your-site.vercel.app/aisha`. Opening that route loads the saved recipient, role, sender, and note through `GET /api/greetings?slug=aisha`. A greeting for the same normalized recipient updates that recipient's existing record, keeping the short URL stable.

Supported roles are `customer`, `member`, `friend`, and `family`. The greeting API stores only the bounded fields needed for the card: recipient name, sender name, role, note, creation time, and update time.

If MongoDB is unavailable, the frontend automatically falls back to a self-contained encoded link so sharing still works. Existing legacy `?to=...&from=...&role=...&note=...` links and earlier `?s=...` links continue to decode. Recent links shown in the builder remain browser-local in `localStorage`.
