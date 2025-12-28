# News App

A modern news application built with React and TypeScript.  
The app consists of multiple pages and reusable components, fetches news data from an external API, and allows users to switch between Light/Dark mode and English/Arabic language globally.

Theme and language preferences are persisted using localStorage, ensuring a consistent user experience across sessions.

---

## Features

- Modern UI built with Tailwind CSS
- Dark / Light theme toggle (global)
- Bilingual support (English / Arabic)
- News data fetched using RTK Query
- Global state management with Redux Toolkit
- LocalStorage persistence for theme and language
- Skeleton loading states
- Fully responsive design

---

## Tech Stack

- React 19.2.0
- TypeScript
- Redux Toolkit 9.2.0
- RTK Query 2.11.2
- React Router v6
- Tailwind CSS 3.4
- Vite

---

## Pages

- Home Page – News list page
- Article Page – Single news/post view
- Categories Page – News categorized by topic

---

## Components

- Header  
- Footer  
- Carousel  
- Advertisement  

---

## Project Structure Overview


- Home page serves as the news list page.
- Article page functions as the post view page.
- Additionally, a Categories page is included based on the application requirements, along with reusable components.
- Redux Toolkit manages global state (theme & language)
- RTK Query handles API data fetching

---

## Installation & Setup

No environment variables are required for this project.

### Steps to run locally

```bash
git clone <repository-url>
cd news-app
npm install
npm run dev




# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
``` -->
