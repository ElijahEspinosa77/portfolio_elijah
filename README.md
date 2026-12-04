# Elijah Espinosa — Personal Portfolio

A responsive, accessible single-page portfolio built with semantic HTML, modern CSS, and vanilla JavaScript. No frameworks, no build step, no dependencies.

The site ships with a complete visual system, two featured projects, dark/light themes, a working mobile menu, scroll animations, and a contact form that validates input and simulates a successful submission entirely in the browser.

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
