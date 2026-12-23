# Launching to millions

Dapplin is only static files. There is no server, database or login to overload, so capacity depends on the host.

- First visit: a few hundred KB, then about 1.8 MB stored quietly for offline use. A lesson adds a few hundred KB of voice and pictures. Repeat visits load from the device.
- After the first visit it opens with no internet. "Grown-ups > Save for offline" stores every voice for one language, for school Wi-Fi.

## Move off the free Vercel plan first

Vercel's Hobby plan includes 100 GB of transfer a month, is for personal non-commercial use, and can pause a site that goes over ([docs](https://vercel.com/docs/plans/hobby)). At roughly 5 MB per child that is about 20,000 children, not 2 million.

Cloudflare Pages serves static files free with no request or bandwidth meter, up to 20,000 files on its free plan ([docs](https://developers.cloudflare.com/pages/functions/pricing/), [limits](https://developers.cloudflare.com/pages/platform/limits/)). Dapplin has about 5,100 files. With a Cloudflare account:

```
npx wrangler login
npm run deploy:cloudflare
```

`public/_headers` already holds the caching and security rules.

## Before a state-wide launch

1. **Voice licence.** The clips were made with `edge-tts`, an unofficial route to Microsoft's voices, with no licence for publishing at scale. Re-record through Azure Speech (same voices): set `AZURE_SPEECH_KEY` and `AZURE_SPEECH_REGION`, move `public/v` aside, run `npm run voices`. Word timings are then estimated.
2. **Language review.** Have Telugu, Hindi and English primary teachers review the lessons, Telugu grammar above all.
3. **Try it with children**, on the cheapest phones they really use.
4. **Name.** Do a trademark search for "Dapplin" and buy a domain.
