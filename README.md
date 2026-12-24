# Best Property Agent Christmas street

An interactive Christmas greeting. Open the door, light up six homes, then send a personalised door to someone.

Built with Vite, React and TypeScript. Illustrations are SVG, motion is CSS, fireworks and snow are Canvas, and the carol is generated with Web Audio. There is no backend.

## Run it

    npm install
    npm run dev

## Deploy to Netlify

In Netlify choose "Add new site", then "Import an existing project", and pick this repository. The build settings come from `netlify.toml`. Every push to `main` then updates the site.

The social preview image needs the site's full address. Netlify provides it at build time, so redeploy once after changing the site name or domain. To force a specific domain, set a `SITE_URL` environment variable, for example `https://christmas.example.com`.

## Where to change things

| What | File |
| --- | --- |
| Wishes and houses | `src/components/houses.tsx` (list at the bottom) |
| Headline and closing message | `src/components/Street.tsx` |
| Door colours, wreaths, name rules | `src/lib/greeting.ts` |
| Carol and sound effects | `src/lib/audio.ts` |
| Colours, type and motion | `src/styles.css` |
| Social preview image | `public/og.jpg` |

Names in a shared link sit after the `#`, so they are never sent to the server.
