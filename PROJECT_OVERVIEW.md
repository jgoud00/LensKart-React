# LensKart React SPA - Project Overview

This document provides a comprehensive overview of the LensKart project, describing its structure, functionality, and visual design.

## 1. What is this project?
LensKart is a modern, Single Page Application (SPA) built using React and Vite. It was recently converted from a traditional multi-page static HTML website into a dynamic React application. It serves as an e-commerce storefront for an eyewear brand, allowing users to browse frames and place orders.

## 2. How it Looks (Design & UI)
- **Theme & Colors:** The default light mode uses a clean `#f7f9fc` background with a prominent `#2c6bed` (vibrant blue) for navigation, buttons, and headers.
- **Dark Mode:** A persistent toggle button (🌙/☀️) in the bottom right corner switches the app into Dark Mode. This changes the background to deep grays/blacks (`#121212`, `#1e1e1e`) and adjusts text colors for comfortable night viewing.
- **Animations:** The site features smooth micro-interactions. Elements fade and slide in when the page loads (`fadeInUp`, `fadeInDown`). Buttons scale up on hover, and product cards lift slightly to create a 3D effect.
- **Responsive:** The shop uses a CSS Grid layout (`auto-fit`) to gracefully adapt the product cards to any screen size, from mobile phones to wide desktop monitors.

## 3. What is What & Which is Where (Folder Structure)

The project is organized in a highly modular way. Here is a map of the file structure:

```text
LensKart-main/
│
├── legacy/                  -> Contains the original, pre-React static HTML files (index.html, shop.html, order.html) for backup.
│
├── src/                     -> The main source code folder containing all React logic and styles.
│   │
│   ├── main.jsx             -> The entry point of the React application that hooks into the standard index.html.
│   ├── App.jsx              -> The root component. It manages the Dark Mode state and defines the routing structure using React Router.
│   ├── index.css            -> The global stylesheet containing all UI styling, CSS animations, and dark mode overrides.
│   │
│   ├── components/          -> Reusable building blocks of the UI.
│   │   ├── Header.jsx       -> The top title section ("LensKart - Premium Eyewear").
│   │   ├── Navbar.jsx       -> The navigation bar linking to Home, Shop, and Order.
│   │   ├── Footer.jsx       -> The copyright footer at the bottom of the page.
│   │   ├── ThemeToggle.jsx  -> The floating button that switches between light and dark themes.
│   │   └── ProductCard.jsx  -> A reusable card displaying a single pair of glasses (image, title, price, and buy button).
│   │
│   └── pages/               -> The main views (pages) of the application.
│       ├── Home.jsx         -> The landing page featuring the hero section and "About Us".
│       ├── Shop.jsx         -> The product catalog rendering a grid of ProductCard components.
│       └── Order.jsx        -> The checkout/form page to collect user details and prescription data.
│
├── index.html               -> The base HTML template where the React app mounts.
├── package.json             -> Lists project dependencies (like react, react-router-dom, vite) and scripts.
└── vite.config.js           -> Configuration for the Vite build tool.
```

## 4. Key Functionality
- **Instant Navigation:** Because it uses `react-router-dom`, moving between Home, Shop, and Order pages happens instantly without reloading the browser window.
- **Dynamic Rendering:** The Shop page generates its layout dynamically by iterating over an array of product data objects and rendering a `ProductCard` for each one.
- **State Management:** The Light/Dark mode state is held at the very top of the app (`App.jsx`) so that it applies globally across all routes.
