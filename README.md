# Hikari

### A curtain and blind studio site where you can see the light before you buy.

Hikari (光) is the Japanese word for light: the soft glow that settles into a room when a window is dressed just right. This demo is built around that idea, for a made-to-measure curtain and blind studio in Bangkok. You can browse the catalog, try fabrics in a room and watch how much daylight each one lets through, step through rooms the studio has dressed and book a free home visit. Nothing is sent anywhere: the booking form only checks what you typed, so the site runs with no backend.

![Hero](docs/hero.jpg)

| Light Studio                                                                | Rooms we've dressed                                         | Book a home visit                                             |
| --------------------------------------------------------------------------- | ----------------------------------------------------------- | ------------------------------------------------------------- |
| ![Light Studio with fabric picker and light reading](docs/light-studio.jpg) | ![Room viewer with a marker on the curtain](docs/rooms.jpg) | ![Home visit steps beside the request form](docs/booking.jpg) |

## Features

**Light Studio**

- Four fabrics, from sheer voile to blackout. Draw the curtains with a slider and watch the daylight reading drop as the room darkens.
- A Morning, Noon and Evening switch shows each fabric in different light. On phones, the swatches and slider sit directly on the room photo, so every change stays in view.

**Catalog and rooms**

- The catalog filters by All, Curtains or Blinds. Product cards reveal the price and a short note on hover. On phones the price sits below the product name.
- Four rooms play one after another in a gallery. Pick a room from the tabs on desktop, or tap the room label or swipe the photo on a phone.
- Each room has a marker on the curtain. Tap it to see the product, a short note and its price. Playback pauses while you hover over the gallery or have a marker open.

**Home visit**

- The three steps of a home visit sit beside the request form. The line joining the steps draws itself as you scroll.
- "Bring this fabric to my visit" in Light Studio adds your fabric to the form as a chip. You can remove it before sending.
- The form checks your input in the browser and shows a demo confirmation. Try it with a sample phone number.

**Details**

- The hero opens out from a framed card as a beam of light crosses the room. The headline comes into focus word by word, the four stats count up, and on desktop a patch of sunlight follows the cursor.
- The glass header widens into a full white bar as you scroll. Once the catalog reaches the top, it hides on the way down and comes back on the way up. On phones, scrolling closes the menu, which rolls up into the header like a blind.
- On phones, the four reasons to choose the studio become a row you swipe sideways.
- A strip of service promises runs under the hero. Studio stats count up beside a short timeline, reviews scroll in a loop, and a band of light passes over the footer wordmark.
- A favicon, an iPhone home-screen icon, and a share image for LINE, Facebook and X with a half-drawn curtain.

![Catalog](docs/catalog.jpg)

## Tech stack

| Area      | Choice                                                         |
| --------- | -------------------------------------------------------------- |
| Framework | Next.js 16 (App Router, Turbopack, Cache Components), React 19 |
| Language  | TypeScript                                                     |
| Styling   | Tailwind CSS v4                                                |
| Animation | Motion                                                         |
| Scrolling | Lenis                                                          |
| Type      | Manrope                                                        |

## Getting started

This project requires Node.js 22 or later and pnpm. To install the pinned pnpm version, run `npm install --global pnpm@10.28.0`.

```bash
pnpm install
pnpm dev
```

Then open http://localhost:3000.

| Command      | What it does                 |
| ------------ | ---------------------------- |
| `pnpm dev`   | Start the development server |
| `pnpm build` | Build for production         |
| `pnpm start` | Serve the production build   |
| `pnpm lint`  | Lint with ESLint             |

The page builds as fully static.

### Configuration

Nothing needs configuring for local use. There is one optional variable:

| Variable               | What it's for                                                                                                                                             |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | The absolute URL used in share images. On Vercel the production URL is picked up automatically. Everywhere else it falls back to `http://localhost:3000`. |

## Project structure

```
src/
├── app/                 the page, layout, global styles, icons and share image (fonts in _fonts/)
├── components/          one file per section, plus the pieces they share
│   └── ui/motion.tsx    RevealText (word-by-word headings) and CountUp
└── lib/
    ├── content.ts       every piece of copy, price and photo on the page
    └── fabric-pick.ts   hands a fabric from Light Studio to the booking form
docs/                    screenshots for this README
```

The section components are `Hero`, `Ticker`, `Catalog`, `LightStudio`, `Rooms`, `About`, `Reasons`, `Reviews`, `Visit` and `Footer`. These files are shared between sections:

| File           | What it holds                                        |
| -------------- | ---------------------------------------------------- |
| `Nav`          | The header, its moving background and the phone menu |
| `SmoothScroll` | Lenis and the reduced-motion switch                  |
| `Arrow`        | The arrow used in buttons                            |
| `ui/motion`    | The heading reveal and the count-up numbers          |

### Adding content

Content changes don't need any component code. Everything lives in `src/lib/content.ts`.

- **Product:** add an entry to `products` with its `type` (`curtains` or `blinds`). It appears under the right filter.
- **Room:** add an entry to `rooms` with the photo and the `spot` where the curtain is.
- **Fabric:** add it to `fabrics` with its colour and how much light it lets through (`pass`, from 0 to 1).

## How it works

**Room markers.** The markers are placed in photo space, not screen space. Each room stores the point on the curtain as a fraction of the original photo (`spot: { x, y }`). Once the photo loads, `Rooms.tsx` reads its natural aspect ratio and works out where that point lands under `object-fit: cover` for the current frame size. The dot stays on the curtain whether the frame is portrait on a phone or wide on a desktop. If there isn't room above the dot for the label, it hangs below instead, and it flips to the left near the right edge.

**Light Studio.** The light in the room is `time × (1 − closed × (1 − fabric))`, where `fabric` is the share of light that fabric lets through when fully closed. All three values run through springs, so changing any of them eases the room rather than snapping it. The stage keeps a fixed height on desktop, so switching fabric never resizes the photo.

**Header.** The header background is a single element that moves between two shapes. `Nav.tsx` measures the link list and the full bar with a `ResizeObserver` and animates the background's position and size between them. It doesn't use a scale transform, because scaling would stretch the rounded ends and the backdrop blur partway through. Hiding on scroll only reacts to a clear direction, so Lenis easing out at the end of a scroll doesn't bring the header back by itself.

**Fabric hand-off.** Light Studio and the booking form are separate sections, so the fabric goes through a small window event (`src/lib/fabric-pick.ts`) rather than shared state. The studio announces the fabric when you press the button, and the form listens and shows the chip.

**Reduced motion.** Lenis is turned off for anyone who prefers reduced motion, and Motion follows the same setting. Motion only drops transforms on its own, so blur and fades are handled by hand: headings appear as plain text instead of rising out of a blur, and the rooms viewer crossfades without blurring. The marquee and the footer sheen stop too, and the counters show their final value straight away.

**Images.** Photos come from Unsplash through `next/image`, which sends AVIF to browsers that accept it and WebP to the rest. The hero photo is requested at 3840px and quality 90, so it stays sharp on retina screens. That quality has to be listed in `images.qualities` in `next.config.ts`, which Next.js 16 requires.

**Share image.** The share image is drawn in code (`src/app/opengraph-image.tsx`) with Manrope loaded from `src/app/_fonts`. The font read is wrapped in `'use cache'`. With Cache Components on, a plain async file read would make the image render on every request instead of once at build time.

## License

© 2026 Hikari by windyoncloud. All rights reserved.
