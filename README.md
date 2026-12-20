# ⌨️ Typing Speed Test

A modern, responsive **Typing Speed Test** web application built with **Angular 21** (Zoneless + Signals + `OnPush`), inspired by the [Frontend Mentor](https://www.frontendmentor.io/) challenge.

![Angular](https://img.shields.io/badge/Angular-21-DD0031?logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)
![Storybook](https://img.shields.io/badge/Storybook-10-FF4785?logo=storybook&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-4-6E9F18?logo=vitest&logoColor=white)
![ESLint](https://img.shields.io/badge/ESLint-10-4B32C3?logo=eslint&logoColor=white)
![Prettier](https://img.shields.io/badge/Prettier-3-F7B93E?logo=prettier&logoColor=black)

---

## ✨ Features

- **Real-time Metrics:** Live **WPM**, **Accuracy (%)**, and **Timer** feedback as you type.
- **Game Modes:** Switch between **Timed (60s)** and **Passage** modes.
- **Difficulty Levels:** Practice across **Easy**, **Medium**, and **Hard** passages.
- **Personal Best Tracking:** Persists your highest WPM score in `localStorage`.
- **Responsive Design (`>= 320px`):**
  - Desktop button selectors that adapt into a custom accessible `<app-dropdown>` on mobile (`<= 768px`).
  - Hidden mobile input & container-scoped scrolling to prevent page jumps and line reflow on virtual keyboards.
- **Browser & Theme Safeguards:** Explicit `color-scheme: dark` to prevent aggressive force-dark inversion, plus a dismissible warning banner for non-standard/in-app browsers.

---

## ⚡ Lighthouse & Core Web Vitals (Mobile)

| Metric / Category  | Score / Value |
| ------------------ | ------------- |
| **Accessibility**  | `100`         |
| **Best Practices** | `100`         |
| **SEO**            | `100`         |
| **LCP**            | `217 ms`      |
| **CLS**            | `0.00`        |

---

## 🧱 Architecture

Feature-oriented structure using standalone components, signals, and `ChangeDetectionStrategy.OnPush`:

```text
src/app/
├── features/typing-test/
│   ├── components/     # typing-header, typing-metrics, typing-action, typing-start, selectors
│   ├── directives/     # typing-listener.directive
│   ├── pages/          # typing-test page
│   ├── services/       # typing-engine, typing-random-text, typing-timer
│   └── utils/          # typing-metrics calculations
└── shared/
    ├── components/     # badge, button-action, button-selector, dropdown, metric, selector, browser-warning-banner
    ├── services/       # storage.service
    └── utils/          # browser-support.util
```

---

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start development server (http://localhost:4200/)
npm start
```

### Available Scripts

| Command                   | Description                                                 |
| ------------------------- | ----------------------------------------------------------- |
| `npm start`               | Start the Angular dev server                                |
| `npm run build`           | Build the production bundle into `dist/`                    |
| `npm test`                | Run unit tests with Vitest                                  |
| `npm run lint`            | Run ESLint (`ng lint`) across TypeScript and HTML templates |
| `npm run format`          | Format all files with Prettier                              |
| `npm run format:check`    | Verify formatting with Prettier                             |
| `npm run storybook`       | Start Storybook on `http://localhost:6006/`                 |
| `npm run build-storybook` | Build static Storybook into `storybook-static/`             |

---

## 🔒 Quality & CI

- **Pre-commit (`husky` + `lint-staged`):** Automatically runs `eslint --fix` and `prettier --write` on staged files.
- **GitHub Actions ([`ci.yml`](.github/workflows/ci.yml)):** Runs `npm run format:check`, `npm run lint`, and `npm run build` on every Pull Request and push to `main`.
