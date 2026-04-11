# Velocity – Premium Auto Diagnostics HTML Template

Velocity is a high-performance, fully responsive HTML/CSS/JS template designed specifically for premium automotive tuning, diagnostics, and performance engineering facilities. 

Built with modern web standards, it features a mobile-first responsive architecture, dynamic skeleton loaders, custom form validation, and full cross-browser compatibility.

---

## 🚀 Key Features

* **100% Responsive Layout:** Flawless scaling from 4K desktop down to 320px mobile screens.
* **Dual Homepages:** Choose between a Classic Layout and a Premium Split-Hero layout.
* **Theme Engine:** Built-in Dark/Light mode toggle with system-preference detection.
* **RTL Ready:** Seamless Right-to-Left language mirroring via a global toggle.
* **Smart Form Validation:** Custom client-side JS tooltips replacing default browser popups.
* **Premium Dashboards:** Complete UI for both User and Admin portals with collapsible sidebars.
* **SEO Optimized:** Semantic HTML5 structure passing strict W3C standards.

---

## 📁 Project Architecture

```text
velocity-template/
├── assets/
│   ├── css/
│   │   ├── style.css          # Global styles, variables, flexbox grids, and responsive media queries
│   │   ├── premium.css        # Specific styles for the Home-2 split hero and skeleton loaders
│   │   ├── pricing.css        # Layout rules for the 3-tier pricing cards and popular badge
│   │   └── dashboard.css      # Admin and User dashboard sidebar and metric styling
│   ├── js/
│   │   └── main.js            # Core logic: form validation, theme toggle, RTL, and mobile nav
│   └── images/
│       └── favicon.svg        # Custom vector brand logo for the browser tab
├── pages/
│   ├── home-2.html            # Premium Split-Hero Homepage
│   ├── about.html             # Company Facility & Story
│   ├── services.html          # Detailed Service Offerings
│   ├── pricing.html           # 3-Tier Performance Packages
│   ├── contact.html           # Location & Inquiry Form
│   ├── login.html             # User Authentication
│   ├── signup.html            # New Account Creation
│   ├── dashboard-user.html    # Client Portal
│   ├── dashboard2.html        # Admin Management Portal
├── index.html                 # Classic Homepage 
└── README.md                  # Template documentation and setup instructions

# 🛠️ Installation Guide

Velocity is a static HTML template requiring no backend compilation to view.

## Extract the Files
Unzip the downloaded template package.

## Open the Project
Open the `velocity-template` folder in your preferred code editor.

## Launch
Double-click `index.html` or use a local development server (like VS Code's "Live Server" extension) to view the template in your browser.

# 🎨 Customization Guide

1. **Brand Colors**
   - All colors are managed via CSS Variables at the top of `assets/css/style.css`.
   - To change the overall theme, update the hex codes in the `:root` block:

```css
:root {
    --primary-color: #0055FF; /* Change to your brand's main color */
    --secondary-color: #111111;
    --primary-gradient: linear-gradient(135deg, #0055FF 0%, #002299 100%);
}
```
2. **Typography**
   - The template uses Montserrat from Google Fonts.
   - To change the font, update the `<link>` tag in the `<head>` of your HTML files,
and update the CSS variable:

```css
:root {
    --font-main: 'Your New Font', sans-serif;
}
```
3. **Images & Branding**
   - *Photography:* Placeholder images are currently linked via Unsplash URLs.
     Place your optimized `.jpg` or `.webp` files into `assets/images/`
and update the `src` paths in the HTML or CSS.
   - *Favicon:* Replace `assets/images/favicon.svg` with your own vector file to update the browser tab icon across all pages.

# 🤝 Credits & Resources

- **Fonts:** Google Fonts (Montserrat)
- **Images:** Unsplash
- **Icons:** Custom SVG and structural glyphs.

# 📝 Changelog

- **v1.0.0** - Initial Release
  - Implemented global CSS Flexbox/Grid architecture.
  - Added Premium Home-2 with skeleton loaders.
  - Added Smart Custom Form Validation in `main.js`.
  - Optimized strict mobile breakpoint responsiveness (`<768px` and `<480px`).
  - Finalized RTL and Dark Mode global toggles.
  - Integrated custom SVG Favicon.