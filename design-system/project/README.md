This is the design language of kelvinbenzali.com, taken from the code that runs the site. Use it for new sections, new pages and anything else in Kelvin's name.

## The look in five rules

1. **Flat blocks of colour, stacked.** Each home page section is one solid ground: `page`, `navy-about`, `page`, `paper`, `page`. Alternate a coloured section with a white one. No textures, no gradient backgrounds.
2. **One accent.** `accent` marks what matters most in a block: an employer name, the result figures, the active tab, the full stop after a title. Everything around it stays neutral, and no second colour competes with it.
3. **One typeface, big jumps in size.** Plus Jakarta Sans throughout. A section opens at 60px or larger and drops straight to 16 to 20px copy.
4. **Numbers carry the proof.** Lead with a figure and a plain label ("80%", "Fewer False-Positive Alerts"), never an adjective.
5. **Still by default.** Things move when hovered or first seen. Only the live dot and the Lumin Novel slideshow run on their own.

## Content

- Write in the first person: "I love solving complex problems and designing resilient systems."
- State what was done and what changed: "Raised automated test coverage by 30% and introduced a blameless post-mortem process, reducing repeat incidents."
- Use sentence case for copy and navigation. Project card titles, metric labels and status pills use title case ("Audit Events Capacity"). Uppercase is for `eyebrow` lines and date chips only.
- Section openers are one or two words with punctuation: "Work.", "Say hi.", "About Me:", "Lumin Novel."
- Bold names and nouns inside a paragraph, a few words at most. On `navy-about` those words turn `rose-400`; elsewhere they keep the text colour.
- No emoji. Country flags in the dashboard are small round images.
- Links that leave a section end in an arrow: "Visit luminnovel.com →".

## Colour

Light grounds are `page`, `page-project` (only `/project`) and `paper` (only Lumin Novel). Dark grounds are `navy-about` and `slate-800` (the contact panel).

- Set text in `ink`, supporting text in `gray-700` or `gray-600`. Use `gray-500` for labels on white.
- Set small emerald text in `accent-text`. `accent` itself is 2.5:1 on white, so keep it to figures of 30px and up, dots, underlines and punctuation.
- `emerald-100` and `sky-100` tint the two Work panels. A third employer needs its own pale tint; do not repeat one.
- Layer navy in order: `navy-about`, then `navy-panel`, then `navy-panel-soft`. Separate layers with `navy-line`, not shadows.
- Chart series run `emerald-500`, `sky-500`, `slate-400`, `rose-400`, in that order.
- `paper` and its family are Lumin Novel's own colours. Another client project should bring its own ground and keep Kelvin's `accent` for the full stop, active dot and link underline.
- The site has no dark mode.

Four shipped pairs fall short of 4.5:1 for small text: `gray-400` on `gray-50` (footer), `emerald-600` on `paper` (eyebrow), `gray-500` on `page-project`, and `on-navy-faint` on the dashboard. Leave them as they are when matching the site; in new work use `gray-500`, `accent-text`, `gray-600` and `on-navy-muted`.

## Type

- Open a full-width section with `billboard`, sitting on the seam so it overlaps the block below. Open a two-column section with `section-title`.
- Every heading is tracked at -0.025em. "Say hi." is the exception, untracked.
- The code asks for weight 800 on billboards, "Lumin Novel." and the contact email. Only 400 to 700 are loaded, so they render at 700. Design at 700.
- Cap paragraphs at about 65 characters. Use `lead` in feature sections, `body` elsewhere.
- Nothing below 12px, except inside the Lumin Novel storefront mock-up.

## Layout

- Centre content in `container-max` with a `space-6` gutter. Break out edge to edge only for paired colour blocks: Work, and Contact with its photo.
- Pad sections `section-y-sm` on phones and `section-y` from 768px.
- Feature sections are two columns from 768px and stack on phones. The shipped splits are 1:1 (hero, Work, Contact), 5.5:4.5 (About) and 5:6 (Lumin Novel). Copy sits left, the visual right. Only the hero puts its picture first on phones.
- The navigation is centred with no logo. It scrolls away on the home page and sticks on `/project`.

## Shape, borders and shadow

- `radius-2xl` for cards, photos, frames and buttons; `radius-xl` for tiles inside a card; `radius-lg` for bars; `radius-md` for tech tags; `radius-full` for chips and dots. Full-width blocks are square.
- Cards are white or navy with a 1px border and no shadow. `shadow-frame` belongs to one object, the browser frame.
- Blur appears once, behind the sticky header.
- Gradients appear only as data: bar fills and the fade under chart lines.

## Motion

- Hover transitions take 300ms. Three moves cover the site: colour shifts to emerald, icons and logos grow (1.1, 1.15), and the "View Project" bar slides up.
- The hero line types itself once, 20ms a character. The slideshow changes every 4 seconds and pauses on hover.
- The site does not yet respond to the reduced-motion setting. New motion should.
- Never put content or a link behind hover alone. The "View Project" bar does this today: on a phone nothing shows it is there until the panel is tapped.

## Imagery and icons

- Photos are real: Kelvin at his desk, Kelvin against a plain wall. No stock. The contact photo is lifted 10% in brightness, contrast and saturation.
- Project visuals are diagrams on a cream ground, or product screenshots, in a 16px frame. Click opens them full size.
- Interface icons are [Lucide](https://lucide.dev), 16px in tabs, 13 to 14px inline. Brand marks come from Simple Icons at 22px in `gray-400`.
- There is no logo. The name in `hero-name` is the identity. The KB monogram is for the browser tab.
- Tokopedia, ByteDance and Lumin Novel marks belong to those companies. Use them only to name the employer or project.

## Building with it

- `components/bundle.js` puts the site's real React components on `window.KBPortfolio`. Load React 18 first, then `tokens.css` and `components/bundle.css`. The site's pictures are embedded in it.
- `components/bundle.css` holds the Tailwind classes the site uses, plus common spacing, type and colour utilities, so a mock-up can carry the same class names into the code.
- Colours inside the components come from their Tailwind classes. Changing a value in `tokens.json` does not recolour them: change the site's code, then rebuild.
- `SectionHeadings` and `Chips` are patterns, not importable components. The site writes them inline.
- Everything is generated in the `kben19/Portfolio` repository by `node design-system/build.mjs`.
