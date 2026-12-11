# Soma HOUSE

CamSession is a Next.js live creator room site. It includes creator and room discovery, live status, browser camera and microphone publishing, viewer playback, and in-room text chat. Live video is transported through LiveKit Cloud. Creator profile records and image assets are currently bundled sample content in `lib/data.ts` and `public/`.

## Requirements

- Node.js 20.9 or newer 
- npm
- A LiveKit Cloud project for live video, audio, room status, and chat
 
## Run locally

```bash
npm install
npm run dev
```

Copy `.env.example` to `.env.local` and fill in the values below. Open http://localhost:3000.

## Environment variables

| Variable | Exposure | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public | Canonical production site URL, including `https://` |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Public | Monitored contact inbox shown in site details |
| `NEXT_PUBLIC_LIVEKIT_URL` | Public | LiveKit Cloud WebSocket URL (`wss://…livekit.cloud`) |
| `LIVEKIT_API_KEY` | Server only | LiveKit project API key |
| `LIVEKIT_API_SECRET` | Server only | LiveKit project API secret; never use a `NEXT_PUBLIC_` prefix |
| `CAMSESSION_CREATOR_KEYS` | Server only | JSON map of creator slug to a long random broadcast key |

Example creator key map (replace the sample secret with a unique random value):

```dotenv
CAMSESSION_CREATOR_KEYS='{"aadhya":"replace-with-a-long-random-secret"}'
```

Create a key entry for each creator who is allowed to broadcast. The key is entered on that creator's profile page and validated by the server. Keep `.env.local` out of source control. On Vercel, add the variables in Project Settings → Environment Variables, select the environments where they apply, then redeploy.

## Deploy to Vercel

1. Import the repository and use Vercel's Next.js framework preset.
2. Add the environment variables above to Preview and Production as needed.
3. Add a LiveKit Cloud project's WebSocket URL, API key, and secret. Keep both LiveKit credentials server-only.
4. Configure the creator key JSON map. Give each authorized creator their own strong key through a secure channel.
5. Set `NEXT_PUBLIC_SITE_URL` to the production HTTPS domain and `NEXT_PUBLIC_CONTACT_EMAIL` to a monitored inbox.
6. Deploy, then test a creator broadcast and a viewer session from separate browsers/devices. Verify `/sitemap.xml` and `/robots.txt`.

## Product boundaries

Creator and room records are static sample data; editing `lib/data.ts` changes the directory. The live video, audio and ephemeral room chat use LiveKit Cloud. This version does not include user accounts, creator self-registration, persistent chat, paid sessions, subscriptions, tips, a moderation dashboard, or reporting workflows. Before opening public creator access, add a supported account/onboarding flow, age and identity checks, creator consent and rights processes, moderation/reporting, and published policies that reflect actual data handling. Do not publish media without documented permission.

## Build

```bash
npm run typecheck
npm run build
```
