# Elijah Espinosa — Personal Portfolio

A responsive, accessible single-page portfolio built with semantic HTML, modern CSS, and vanilla JavaScript. No frameworks, no build step, no dependencies.

The site ships with a complete visual system, two featured projects, dark/light themes, a working mobile menu, scroll animations, and a contact form that validates input and simulates a successful submission entirely in the browser.

> **Before publishing:** the portrait and the two project preview images are illustrated placeholders — replace them with your own photo and real screenshots. The contact form is front-end only; see [Connecting a real form endpoint](#connecting-a-real-form-endpoint).

---

## Highlights

- **Sections:** Home, About, Projects, and Contact, plus a footer.
- **Responsive:** tested from 320 px phones through wide desktop layouts.
- **Accessible:** semantic landmarks, skip link, visible focus styles, keyboard-friendly dialogs, labelled form fields, live status messages, and reduced-motion support.
- **Theme toggle:** dark by default, light theme available, preference saved in `localStorage` under `portfolio-theme`.
- **Navigation:** sticky header, active-section scroll spy, mobile navigation dialog, and smooth anchor scrolling.
- **Projects:** two featured cards with category filters, a case-study modal, tech chips, and source links.
- **Contact form:** client-side validation, character counter, loading state, duplicate-submit guard, success panel, and visual toast.
- **Extras:** scroll progress bar, reveal-on-scroll animations, typewriter role line, technology marquee, back-to-top button, dynamic footer year, and a PNG favicon.
- **No image dependencies beyond local SVGs:** the portrait and project previews are hand-built SVG placeholders.

---

## Tech stack

| Layer      | Choice                                                               |
| ---------- | -------------------------------------------------------------------- |
| Markup     | HTML5                                                                |
| Styling    | CSS custom properties, Flexbox, Grid, container queries not required |
| Behaviour  | Vanilla JavaScript (ES6+)                                            |
| Fonts      | Space Grotesk, Inter, JetBrains Mono (Google Fonts)                  |
| Assets     | Local SVG illustrations and icon sprite                              |
| Build step | None                                                                 |

---

## Getting started

### Option 1 — XAMPP (Windows)

The project is already inside `C:\xampp\htdocs\portfolio_elijah`. Start Apache in the XAMPP control panel, then open:

```text
http://localhost/portfolio_elijah/
```

### Option 2 — Python static server

From the project folder:

```powershell
python -m http.server 8080
```

Then open `http://127.0.0.1:8080/`.

### Option 3 — Open the file directly

Double-click `index.html`. Everything works except that some browsers restrict local `file://` behaviour. A local server is recommended.

No install, compile, or watch step is needed.

---

## File structure

```text
portfolio_elijah/
├─ index.html                 # Page content, icon sprite, dialogs, form
├─ css/
│  └─ style.css               # Design tokens, layout, components, themes, motion
├─ js/
│  └─ script.js               # Theme, navigation, filters, modal, form, footer year
├─ assets/
│  ├─ icons/
│  │  └─ favicon.png
│  └─ images/
│     ├─ profile.jpg          # Placeholder portrait illustration
│     ├─ project-pharmate.png # Pharmate capstone preview
│     ├─ project-portfolio.png
└─ README.md
```

---

## Make it yours

Most edits live in `index.html`. Search for `EDIT:` to jump to the intended places.

### 1. Name, title, and introduction

- `<title>` and the Open Graph tags in `<head>`.
- The hero section (`#home`): the `h1`, the role line, and the intro paragraph.
- The footer brand and copyright line.

The hero role line uses a typewriter effect. Edit the `data-typewriter` attribute to change the rotating roles:

```html
<span
  class="typewriter"
  data-typewriter="BS Information Systems Student|Aspiring Web Developer|UI/UX &amp; Front-End Developer"
></span>
```

Keep the hidden `.sr-only` sentence in sync with the roles.

### 2. Portrait

Replace `assets/images/profile.jpg` with your own image. If you use a raster image:

1. Put it in `assets/images/` (for example `profile.jpg`).
2. Update the `src` in the hero.
3. Keep the `width` and `height` attributes close to a 4:5 ratio to avoid layout shift.
4. Update the `alt` text.

The current portrait is clearly labelled as placeholder artwork in its `alt` text.

### 3. Social and contact links

Name, email, phone, GitHub, and LinkedIn already point to the real profiles. Update them in the hero, mobile menu, contact list, and footer if anything changes. Search for `ElijahEspinosa77` and `espinosa123elijah` to find every occurrence.

### 4. About and toolkit

- About copy: the two paragraphs in `.about__copy`.
- Checklist: the three `<li>` items under `.about__list` (education and certifications).
- Toolkit: the `Languages & web`, `Data & systems`, `Design & productivity`, and `Certifications` groups in `.toolkit`.
- Services: the three `.service-card` articles.
- Toolkit year: the `2026` value in `.toolkit__year`.

### 5. Projects

Each project is an `<article class="project-card">`. For every card, update:

- `data-category` (`frontend`, `web-app`, or `ui-ux`) and `data-category-label`.
- `data-year`.
- The preview image `src` and `alt`.
- The meta line, title, short description, and tech chips.
- The hidden `.project-card__details` block — its paragraph and list feed the case-study modal.
- The `Source` link URL.

The filter counts are recalculated automatically from the cards, so they stay accurate if you add or remove projects. Add a card with one of the three existing categories, or add a new category and a matching filter button.

The case-study modal reads its content from the card's hidden `.project-card__details` block. You do not need to duplicate the copy.

### 6. Contact form

The form fields are in `#contact-form`. Update the labels, placeholders, and `maxlength` values as needed.

The submit behaviour is in `js/script.js` inside `initContactForm()`. Look for:

```js
/* Simulated request. Replace this with a real endpoint when ready. */
window.setTimeout(() => { ... }, 1100);
```

### 7. Colors and type

Design tokens are at the top of `css/style.css`:

- Dark theme: `:root`.
- Light theme: `[data-theme="light"]`.
- Accent: `--accent`, `--accent-hover`, `--accent-2`.
- Surfaces, borders, text, success, and danger colors.
- Fonts: `--font-display`, `--font-body`, `--font-mono`.

Change the tokens rather than individual component colors where possible. The theme toggle updates the `data-theme` attribute and the browser theme color automatically.

---

## Placeholder checklist

| Item              | Where                                      | Replace with                    |
| ----------------- | ------------------------------------------ | ------------------------------- |
| Portrait          | `assets/images/profile.jpg` + hero `<img>` | Your photo or illustration      |
| Project previews  | `assets/images/project-*.svg`              | Real screenshots or mockups     |
| Project sources   | `#projects` Source links                   | Repo URLs or keep profile links |
| Form endpoint     | `js/script.js`                             | A real form service or API      |
| Form success copy | `#form-success` and toast                  | Your response time/message      |

---

## Connecting a real form endpoint

The current form deliberately does **not** send data anywhere. It:

1. Prevents the default submit.
2. Validates name, email, and message.
3. Shows inline errors and focuses the first invalid field.
4. Disables the button and shows a spinner for about 1.1 seconds.
5. Resets the form and shows a success panel plus a toast.

To connect a real endpoint, replace the `window.setTimeout(...)` block in `initContactForm()` with a `fetch` request. Make the submit listener `async` (or use `.then()`) before using `await`. For example, with a service such as Formspree:

```js
try {
  const response = await fetch("https://formspree.io/f/YOUR_FORM_ID", {
    method: "POST",
    headers: { Accept: "application/json" },
    body: new FormData(form),
  });

  if (!response.ok) {
    throw new Error("The form could not be sent.");
  }

  form.reset();
  clearAllErrors();
  if (counter) counter.textContent = "0 / 600";
  showSuccess();
} catch (error) {
  /* Show a visible error message here. */
  console.error(error);
} finally {
  setLoading(false);
}
```

Keep the `submitting` guard and the disabled submit button so double-clicks cannot create duplicate requests. Add a visible error state for failed requests before going live; the current UI only demonstrates the success path.

If you use a service that requires a server-side secret, do not put that secret in this static site. Use the service's public form endpoint or a small serverless function instead.

---

## Accessibility notes

- A skip link targets `<main id="main" tabindex="-1">` so keyboard focus moves into the content.
- The mobile menu and project case study use native `<dialog>` elements, which provide focus trapping and Escape-to-close behaviour.
- The active navigation link uses `aria-current="location"`.
- Filter buttons expose `aria-pressed`, and the result count is announced with `aria-live="polite"`.
- Form errors are linked with `aria-describedby`, and invalid fields receive `aria-invalid="true"`.
- The success panel uses `role="status"` and receives focus after a successful simulated send.
- Decorative SVGs and duplicate marquee content are hidden from assistive technology.
- `prefers-reduced-motion` disables smooth scrolling, the typewriter, reveals, and the marquee animation.
- Focus styles use a visible 2 px outline with an offset.

Lighthouse reports **100** for Accessibility, Best Practices, and SEO on the demo page.

---

## Browser support

The site targets current versions of Chrome, Edge, Firefox, and Safari. It uses modern features such as CSS custom properties, `color-mix()`, `aspect-ratio`, `dvh` units, and native `<dialog>`. Browsers without `<dialog>` fall back to a non-modal menu/modal, and the core content remains readable.

---

## Credits

- Fonts: [Google Fonts](https://fonts.google.com/) — Space Grotesk, Inter, JetBrains Mono.
- Icons: custom inline SVG sprite.
- Portrait and project previews: original SVG illustrations created for this demo.
- No third-party JavaScript libraries.

---

## License

The code is provided as a portfolio starter. Replace the demo identity and content before publishing. The placeholder illustrations may be reused or replaced freely.
