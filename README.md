# Readmely

Grade the quality of any GitHub repository's README — paste a URL and get a score out of 100 with clear, actionable suggestions.

[![Build Status](https://img.shields.io/badge/build-passing-brightgreen)](https://github.com)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)
[![Deploy](https://img.shields.io/badge/deploy-Vercel-black)](https://vercel.com)

## Table of Contents

- [Features](#features)
- [Screenshots](#screenshots)
- [Installation](#installation)
- [Usage](#usage)
- [Tech Stack](#tech-stack)
- [Contributing](#contributing)
- [License](#license)

## Features

- Paste a GitHub repo URL (or `owner/repo`) and fetch its README via the GitHub API
- Score the README out of 100 across title, badges, install, usage, license, and more
- See per-criterion feedback with concrete suggestions for what to improve
- Runs entirely in the browser — no backend or API keys required

## Screenshots

![Readmely screenshot](./docs/screenshot.png)

## Installation

```bash
git clone https://github.com/your-username/readmely.git
cd readmely
npm install
npm run dev
```

Open the local URL Vite prints (usually `http://localhost:5173`).

## Usage

1. Start the app with `npm run dev`.
2. Paste a GitHub repository URL into the input field.
3. Submit to fetch and grade the README.
4. Review the overall score and the breakdown for each criterion.

```bash
# Example URLs you can try
https://github.com/facebook/react
https://github.com/vercel/next.js
owner/repo
```

## Tech Stack

- **Vite** — fast local dev and production builds
- **React** — UI for input, loading, and results screens
- **TypeScript** — typed scoring, parsing, and GitHub client code
- **Vercel** — static hosting for the client-only app

## Contributing

Pull requests are welcome. Fork the repo, create a branch for your change, and open a PR with a short description of what you changed and why.

- Keep TypeScript strict and match existing component patterns under `src/`
- Run `npm run lint` before submitting
- Prefer small, focused PRs over large mixed changes

## License

MIT
