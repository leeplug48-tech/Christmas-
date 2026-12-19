# LEE TECH | Litany of Gratitude

A single-file, static Christmas & New Year "Litany of Gratitude" page from LEE TECH to customers and group members. No build step, no database.

## Deploy on Vercel
Import this repository at https://vercel.com/new, choose **Other** as the framework preset, leave build settings empty, and click **Deploy**.

## Files
- `index.html`: the entire site (CSS + JS embedded)
- `leetech-logo.png`: LEE TECH logo (the page falls back to a gold SVG badge if it is missing)
- `favicon.svg`: lightweight browser tab icon
- `og-image.png`: 1200×630 social preview image for WhatsApp, SMS and social platforms

## Surprise links
The builder creates compact static links such as `https://your-site.vercel.app/?s=eyJ0byI6...`. The payload is URL-safe encoded in the link itself, so no database is needed. Legacy `?to=...&from=...&role=...&note=...` links also continue to work.
Roles: `customer`, `member`, `friend`.
