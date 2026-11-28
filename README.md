# 🌿 Urban Air Quality Assistant

An accessible, modular AI web assistant built for **Google for Developers PromptWars (Challenge 06)** that analyzes a household's daily commute, city air conditions, and indoor habits to generate personalized low-emission steps, indoor air quality hacks, and environmental impact insights.

## 🏗️ Architecture & Modular Design
- **`index.html`**: Semantic HTML5 (`<main>`, `<header>`, `<section>`, `<article>`) with full ARIA attributes (`aria-live`, `aria-describedby`), skip-navigation links, and a strict Content Security Policy (CSP).
- **`style.css`**: Responsive, WCAG AA high-contrast stylesheet with clear keyboard focus indicators.
- **`app.js`**: Modular JavaScript integrating Google's `gemini-2.5-flash` model via secure `x-goog-api-key` headers, XSS-safe DOM rendering (`textContent`), schema validation, and in-memory response caching.
- **`tests.js` & CI**: Automated Node.js unit test suite executed via GitHub Actions on every push.

## 🔒 Security & Privacy
- API keys are never hardcoded or appended to URL query strings; they are transmitted solely via the `x-goog-api-key` HTTP header.
- All user inputs are sanitized prior to prompt construction, and AI responses are rendered strictly via safe DOM text nodes (`textContent`) to prevent XSS.

## 🧪 Running Tests
```bash
node tests.js
