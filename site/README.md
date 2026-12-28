# i4techno.com

The new i4 Technologies website, built with [Astro](https://astro.build) as a fast static site. The design rules are in [../DESIGN.md](../DESIGN.md).

## Run it

Requires Node.js 20 or later.

```sh
npm install
npm run dev        # local site at http://localhost:4321
npm run build      # production build in dist/
npm run preview    # serve the production build locally
```

`npm run build:preview` makes a copy whose links work when opened from disk or from a sub-folder (used for review links). Do not deploy that copy.

## Where things are

| What | Where |
|---|---|
| Pages (one file per URL) | `src/pages/` |
| Header, footer, page shell, SEO tags | `src/layouts/Base.astro` |
| Navigation, footer links, contact details, ecosystem stages | `src/lib/site.js` |
| Shared pieces (page header, hero object, image, contact band) | `src/components/` |
| Colours, type, spacing (CSS variables) | `src/styles/global.css` |
| Device overviews | `src/lib/content.js` |
| Image sizes (used for width and height on every image) | `src/data/media.json` |
| Images, 3D renders, fonts | `public/img/`, `public/fonts/` |
| Redirects, cache headers, robots, llms.txt | `public/_redirects`, `public/_headers`, `public/robots.txt`, `public/llms.txt` |

## Pages

The four i's lead the navigation: **Inform** (`/inform/`), **Interact** (`/interact/`), **Integrate** (`/integrate/`) and **Innovate** (`/innovate/`, with `/ip-lead/` Research and IP, and `/u-u/` Usability and utility). The other pages are Home, Education, NPIM, News and media (`/news-media/`), Connect (`/connect/`), Imprint, an HTML sitemap (`/sitemap/`) and a 404 page. `/sitemap.xml` is generated at build time. These URLs match the previous i4techno.com, so old links keep working.

When you add an image, add its size to `src/data/media.json`. The build stops if an image is missing from that file.

## Hero video

The home page plays `public/video/hero.webm` (VP9, most browsers) or `public/video/hero.mp4` (H.264, Safari and older browsers) behind the headline, with `public/video/hero-poster.webp` as the first frame and the fallback.

The current clip is about 25 seconds cut from two VTT videos, used with VTT's agreement as an i4 partner: "Printed intelligence pilot factory" (youtube.com/watch?v=sh62I9fFXgI) and "Printed Intelligence: Roll-to-roll testing for printed electronics" (youtube.com/watch?v=Dhky-E9kAls). VTT's logo stays in the frame. Only shots without captions are used, and the darker blue machine shot opens the loop so the white headline reads on the first frame. For sharper results, ask VTT for the original files and re-cut from those.

To replace the clip, edit it to 1280×720, 15 to 25 seconds, no sound, then run:

```sh
ffmpeg -i edited.mp4 -an -vf "scale=1280:720,fps=25" -c:v libx264 -preset veryslow -crf 27 -pix_fmt yuv420p -g 50 -movflags +faststart public/video/hero.mp4
ffmpeg -i edited.mp4 -an -vf "scale=1280:720,fps=25" -c:v libvpx-vp9 -b:v 0 -crf 38 -row-mt 1 -cpu-used 1 -g 50 public/video/hero.webm
ffmpeg -i edited.mp4 -frames:v 1 -vf scale=1280:720 -c:v libwebp -quality 78 public/video/hero-poster.webp
```

Aim for under about 3 MB each. The video only starts once the page is idle, so it never delays the first render, and it does not play for visitors who ask for reduced motion or have data saver on.

## Motion

All scroll and page motion is in `src/scripts/motion.ts` (header, smooth scrolling with Lenis, parallax, filling statement, sideways text, reveals, counters, page wipe), with its styles in the motion section of `src/styles/global.css`. Add effects with attributes rather than new code:

- `data-parallax="0.05"`: moves an element at a fraction of the scroll speed (negative moves the other way).
- `data-reveal` (optionally `style="--d:2"` to delay): rises in once when it enters the screen.
- `data-count="110" data-suffix="+"`: counts up once.
- `<Split text="…" />` inside a heading: words slide up on load.
- `<Fill text="…" />`: a giant capitalised sentence whose letters fill in on scroll.

Visitors who prefer reduced motion get none of it; check changes with that setting on as well.

## Fonts

Space Grotesk (headings) and Readex Pro (body), both under the SIL Open Font Licence, self-hosted in `public/fonts/` from the `@fontsource-variable` packages.

## Staging copies

Build with `PUBLIC_STAGING=1 npm run build` for any test address. Every page then says `noindex`, so search engines never list the test copy next to i4techno.com.

## Before launch

1. **Contact form.** Set `PUBLIC_FORM_ENDPOINT` to a form service URL (Formspree, Basin, Netlify Forms or the CMS). Until then the form tells visitors their message was not sent and gives the email address.
2. **Hosting.** Any static host works. Netlify or Cloudflare Pages read `public/_redirects` automatically; elsewhere, copy those 301 redirects into the server or CDN settings.
3. **DNS.** Point i4techno.com at the new host only after checking the redirects.
4. **Analytics.** Add a privacy-friendly analytics script (for example Plausible) in `src/layouts/Base.astro`.
5. **Content to confirm with i4.** Press clipping dates and headlines (`src/pages/news-media.astro`); UAE and India office addresses (`src/lib/site.js`); the "first flexible electronics display unit in South Asia and the GCC" claim (`src/pages/interact.astro`); the LinkedIn company URL (`SOCIAL` in `src/lib/site.js`); and the Royalties wording.
6. **Search Console.** After launch, submit `/sitemap.xml` in Google Search Console and Bing Webmaster Tools.

## Editing content (CMS)

Today content is edited in the files above. To give non-developers an editor with roles (admin, editor), connect a headless CMS such as Decap CMS (Git-based, free), Sanity or Payload, and move the page text from `src/pages/` into CMS collections. 

## Confidentiality rule

The public site shows short device overviews only. Do not add process steps, formulas, figures, materials science or production-line detail. That material stays internal.
