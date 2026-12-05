# Elijah Espinosa — Personal Portfolio

## 1. Short Description

A responsive, accessible, single-page personal portfolio website showcasing Elijah Espinosa's background, skills, featured projects, and contact information.

The website features a modern design with dark and light themes, responsive navigation, interactive project cards, scroll animations, and a functional client-side contact form with input validation.

The portfolio is built using HTML, CSS, and vanilla JavaScript without frameworks, external JavaScript libraries, or build tools.

## 2. Technologies Used

- **HTML5** – Semantic page structure and accessible content.
- **CSS3** – Responsive layouts, Flexbox, Grid, custom properties, animations, and dark/light themes.
- **JavaScript (ES6+)** – Interactive components, theme switching, mobile navigation, project filtering, modal dialogs, form validation, and scroll effects.
- **Google Fonts** – Space Grotesk, Inter, and JetBrains Mono.
- **LocalStorage** – Saves the user's selected theme preference.

## 3. Setup Instructions

### Option 1: Run Using XAMPP (Windows)

1. Place the project folder inside:

   `C:\xampp\htdocs\`

2. Start Apache using the XAMPP Control Panel.
3. Open your browser and navigate to:

   `http://localhost/portfolio_elijah/`

### Option 2: Run Using Python

1. Open a terminal or PowerShell inside the project folder.
2. Run the following command:

   `python -m http.server 8080`

3. Open your browser and navigate to:

   `http://127.0.0.1:8080/`

### Option 3: Open Directly

1. Locate the `index.html` file.
2. Double-click it to open the website in your browser.

**Note:** Running the project through a local server is recommended for better browser compatibility.

No installation, dependencies, or build process are required.

## 4. Live Deployed Website

The portfolio website is deployed and hosted using **Vercel**.

**Live Website:** https://portfolioelijah-kf2c93p0d-ey3-deal.vercel.app

## 5. Project Structure

```text
portfolio_elijah/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── icons/
│   │   └── favicon.png
│   └── images/
│       ├── profile.jpg
│       ├── project-pharmate.png
│       └── project-portfolio.png
└── README.md
```

## 6. Features

- Responsive design for mobile, tablet, and desktop.
- Dark and light theme toggle.
- Sticky navigation with active-section tracking.
- Mobile-friendly navigation menu.
- Featured projects with category filters.
- Interactive project case-study modal.
- Contact form with client-side validation.
- Scroll progress indicator.
- Scroll reveal animations.
- Typewriter role animation.
- Technology marquee.
- Back-to-top button.
- Accessibility support and reduced-motion preferences.

## 7. Credits

- **Fonts:** Google Fonts – Space Grotesk, Inter, and JetBrains Mono.
- **Icons:** icons are downloaded from flaticon.com.
- **JavaScript Libraries:** None (Vanilla JavaScript).
