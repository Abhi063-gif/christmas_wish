# Best Property Agent Christmas street

An interactive Christmas greeting. Open the door, light up six homes, then send a personalised door to someone.

Built with Vite, React and TypeScript. Illustrations are SVG, motion is CSS, fireworks and snow are Canvas, and the carol is generated with Web Audio. There is no backend: sign-ups go straight to a Google Sheet.

## Run it

    npm install
    npm run dev

## Deploy to Netlify

In Netlify choose "Add new site", then "Import an existing project", and pick this repository. The build settings come from `netlify.toml`. Every push to `main` then updates the site.

The social preview image needs the site's full address. Netlify provides it at build time, so redeploy once after changing the site name or domain. To force a specific domain, set a `SITE_URL` environment variable, for example `https://christmas.example.com`.

## Collect emails

The email box on the last screen adds each address to a Google Sheet as a new row (date, email, source). Repeat sign-ups are not added twice. To get an Excel file, use File > Download > Microsoft Excel in the sheet.

One-time setup, using the Google account that should own the list:

1. Create a blank sheet at sheets.new and name it.
2. Choose Extensions > Apps Script. Delete the sample code, paste in everything from `google-sheet/Code.gs` and save.
3. Choose Deploy > New deployment, click the gear and pick Web app. Set "Execute as" to Me and "Who has access" to Anyone, then Deploy.
4. Approve access when Google asks. It may warn that the app is unverified, because it is your own private script.
5. Copy the Web app URL (it ends in `/exec`) into `SHEET_URL` in `src/lib/leads.ts`, then push.

The email box stays hidden on the live site until `SHEET_URL` is filled in. If you edit the script later, use Deploy > Manage deployments > Edit > New version, which keeps the same URL.

## Where to change things

| What | File |
| --- | --- |
| Wishes and houses | `src/components/houses.tsx` (list at the bottom) |
| Headline and closing message | `src/components/Street.tsx` |
| Door colours, wreaths, name rules | `src/lib/greeting.ts` |
| Carol and sound effects | `src/lib/audio.ts` |
| Colours, type and motion | `src/styles.css` |
| Email box wording | `src/components/Signup.tsx` |
| Social preview image | `public/og.jpg` |

Names in a shared link sit after the `#`, so they are never sent to the server.
