# Johnson Boys Power Washing - johnsonboyspowerwashing.com

Static single-page site. Deploy the whole folder to Cloudflare Pages as-is.

## Before launch - checklist

1. **Hero video** is currently a Pexels stock clip (video 6160412, two workers power washing concrete) hotlinked from the Pexels CDN. Pexels license is free for commercial use, no attribution required. Hotlinking works but you don't control their CDN, so before launch download it and self-host: save https://videos.pexels.com/video-files/6160412/6160412-uhd_2560_1440_24fps.mp4 as `videos/hero.mp4`, compress it (`ffmpeg -i hero.mp4 -vf scale=1920:-2 -vcodec libx264 -crf 28 -an videos/hero.mp4`), and change the source src in index.html to `videos/hero.mp4`. Even better: swap in real footage from Nate when he has it (the Facebook reel can't be hotlinked; get the original file). Optionally replace `images/hero-poster.jpg` with a still frame; the current one is a generated dark placeholder that only shows while the video loads.
2. **FAQ answers** - the six FAQ entries are realistic filler (marked with an HTML comment). Swap in Nate's real answers.
3. **Photos** - no work photos are in yet. When Nate sends before/afters, we can add a gallery or before/after sliders section (kept it out rather than shipping broken placeholders).
4. **Photo upload on the form** - Nate asked for it, but Web3Forms file attachments are a **Pro feature** ($). Current workaround: the form has a "text photos to (505) 319-8135" note. If he wants true upload, either upgrade Web3Forms or swap the form later.
5. **Owner names** - the About section says "father-and-son" without names. If Nate wants names/photo, slot them into `#about`.
6. **Logo color mismatch** - the logo Nate provided is blue, but his stated brand colors are black & green (site follows the questionnaire). The logo is used in the footer on dark, where the clash is minimal. Worth flagging to him: either get a black/green logo variant or decide the site should shift toward the logo's blue.
7. **Hours** - he answered "contact me," so the site says "by appointment." Update if he settles on hours.
8. **No Google Business Profile yet** - schema.org LocalBusiness markup is already in `index.html`; once he creates a GBP, add the link to the footer/contact and `sameAs`.

## Stack

- Plain HTML/CSS/JS, no build step
- Fonts: Bitter / Public Sans / IBM Plex Mono (Google Fonts)
- Form: Web3Forms, access key `96fc0814-c6cb-4d7d-a361-a817531aa533`, delivers to Johnsonboyspowerwash@gmail.com
- Reduced-motion respected throughout; hero video pauses for those users
