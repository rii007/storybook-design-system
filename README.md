# Storybook Design System

This project demonstrates component-driven development with a small design system built in Next.js and Storybook. The main app lives alongside isolated component stories so each UI piece can be developed, reviewed, and tested before it is used in the app.

## What’s Included

- A Next.js app shell in `app/`
- Reusable UI components in `components/`
- Storybook stories and styles in `stories/`
- Shared design tokens in `styles/tokens.js`

## Core Storybook Components

- Button
- Input Field
- Product Card

## Running Locally

Install dependencies first:

```bash
npm install
```

Run the Next.js app:

```bash
npm run dev
```

Run Storybook:

```bash
npm run storybook
```

Open Storybook in your browser at [http://localhost:6006](http://localhost:6006).

## Storybook Features

- Button variants are controlled through Storybook args and controls.
- The preview includes light and dark background options.
- Stories are available in isolation from the main app.

## Static Build

Generate a deployable Storybook build with:

```bash
npm run build-storybook
```

The static output is written to `storybook-static/`.

## Verification

The current Storybook build completes successfully with `npm run build-storybook`.
