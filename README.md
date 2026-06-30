# PharmaIntellect Pakistan 🇵🇰

**"Bridging the gap between pharmacy school and the real world"**

PharmaIntellect Pakistan is a free pharmacy education platform dedicated to Pakistani PharmD students. It provides high-quality clinical content, career guidance, and a community for future pharmacists.

## 🚀 Project Overview

- **Tech Stack:** Pure HTML5, CSS3, and Vanilla JavaScript.
- **Dependencies:** None (No frameworks, no build tools).
- **Architecture:** Single-Page Application (SPA) style navigation using JavaScript.
- **Design:** Modern dark-mode aesthetic with medical-tech accents.

## 📁 File Structure

```text
pharmaintellect-pk/
├── index.html          # Main structure and content (5 sections)
├── style.css           # Brand identity, layout, and animations
├── script.js           # Navigation, cursor, particles, and interactions
├── README.md           # This guide
├── LICENSE             # MIT License
├── .gitignore          # Standard git ignore rules
└── assets/             # Images and videos
    ├── logo.png        # (Placeholder) Your platform logo
    └── logo-animation.mp4 # (Placeholder) Your logo animation video
```

## 🛠️ Setup Instructions

1. **Download/Clone** the repository.
2. **Open `index.html`** in any modern web browser to view the site locally.
3. **Replace Placeholders:**
   - Place your actual logo in `assets/logo.png`.
   - Place your logo animation video in `assets/logo-animation.mp4`.

## 🌐 Deployment (GitHub Pages)

This project is optimized for GitHub Pages with zero configuration.

1. Create a new repository on GitHub named `pharmaintellect-pk`.
2. Push all files to the `main` branch.
3. Go to **Settings** → **Pages**.
4. Under **Build and deployment**, set **Source** to "Deploy from a branch".
5. Select the `main` branch and the `/ (root)` folder.
6. Click **Save**.
7. Your site will be live at `https://<your-username>.github.io/pharmaintellect-pk/`.

## 🎨 Customization

### Colors
Edit the CSS custom properties at the top of `style.css`:
```css
:root {
    --purple: #6B2FD9;
    --teal: #00C897;
    --dark: #0A0A0A;
    /* ... */
}
```

### Content
Modify the text directly within the `<section>` tags in `index.html`.

### Animations
Adjust timing and behavior in `script.js` (e.g., `initParticles`, `initPreloader`).

## 📄 License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
