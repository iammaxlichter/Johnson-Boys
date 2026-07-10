# Johnson Boys Power Washing - johnsonboyspowerwashing.com

Static single-page site. Deploy the whole folder to Cloudflare Pages as-is.

## Open items - checklist

1. **Hero video** is currently a Pexels stock clip (video 6160412, two workers power washing concrete) hotlinked from the Pexels CDN. Pexels license is free for commercial use, no attribution required. Hotlinking works but you don't control their CDN, so before launch download it and self-host: save https://videos.pexels.com/video-files/6160412/6160412-uhd_2560_1440_24fps.mp4 as `videos/hero.mp4`, compress it (`ffmpeg -i hero.mp4 -vf scale=1920:-2 -vcodec libx264 -crf 28 -an videos/hero.mp4`), and change the source src in index.html to `videos/hero.mp4`. Even better: swap in real footage from Nate when he has it. Optionally replace `images/hero-poster.jpg` with a still frame.
2. **Business name** - the questionnaire says the exact name is "Johnson Boys Power Wash" (no -ing), but the site, domain, and og tags all say "Power Washing". Confirm with Nate which he wants before touching it; the domain implies "Washing".
3. **FAQ answers for "trash day" and "own equipment"** - the client gave the questions but not full answers. The answers on the site are written to be plausible (come after pickup; bring own gear, need a spigot). Have Nate confirm both.
4. **Photo upload on the form** - Web3Forms file attachments are a **Pro feature** ($). Current workaround: the form has a "text photos to (505) 319-8135" note. If he wants true upload, either upgrade Web3Forms or swap the form later.
5. **Hours** - he answered "contact me," so the site says "by appointment." Update if he settles on hours.
6. **No Google Business Profile yet** - schema.org LocalBusiness markup is already in `index.html`; once he creates a GBP, add the link to the footer/contact and `sameAs`.
7. **Membership pricing** - client hasn't set it. The site has a "call or text about it" band for now; swap in real plans when he lands on pricing.

## Done (July 2026 revamp)

- **Palette now matches the logo** (client confirmed): deep navy ink, working blue `#175A9A`, icy sky-blue accents pulled from the logo's water splash. Green is gone.
- **Real FAQ** from the questionnaire (6 questions), plus FAQPage JSON-LD for search.
- **Barrel pricing on the site**: $20 one barrel, $35 both. Shown on the service card, the barrel band, and the FAQ.
- **Before/after slider** in the barrel band using Nate's real interior shots (`barrel-before.jpg` / `barrel-after.jpg`). Draggable, touch and keyboard friendly (the handle is an invisible range input).
- **Field photos section** (3 real job shots) and the crew photo in About (replaced the Facebook reel iframe; the FB follow link stays).
- **Tagline standardized** to the confirmed "We plan then execute" (hero, process, footer, og tags).
- **Membership band** pointing people to call/text since pricing isn't set.
- **Animations**: hero load-in stagger, rising suds in the barrel band, sparkle/scrub on the barrel card hover. All respect `prefers-reduced-motion`.
- **logo-small.png** (256px) now used for favicon, header, and footer so the 2.9MB `logo.png` only loads for og:image.

## Stack

- Plain HTML/CSS/JS, no build step
- Fonts: Bitter / Public Sans / IBM Plex Mono (Google Fonts)
- Form: Web3Forms, access key `96fc0814-c6cb-4d7d-a361-a817531aa533`, delivers to Johnsonboyspowerwash@gmail.com
- Reduced-motion respected throughout; hero video pauses for those users
