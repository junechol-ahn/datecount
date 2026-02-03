# Project Context: datecount

## Project Overview
`datecount` is a **Next.js 16** web application using **React 19** and **TypeScript**. It is styled with **Tailwind CSS v4**.

**Current Feature:**
The project currently hosts a **Single-Player Blackjack Game**.
-   **User vs. Computer Dealer**: Users play against a "Bot" dealer.
-   **Cute Aesthetic**: Features a custom-designed UI with pastel colors and rounded styles.
-   **Game Logic**: Full blackjack implementation (Hit, Stand, Bust, Dealer Logic).

## Tech Stack
-   **Framework:** Next.js 16 (App Router)
-   **Library:** React 19
-   **Language:** TypeScript
-   **Styling:** Tailwind CSS v4
-   **Linting:** ESLint

## Building and Running
The following commands are available via `package.json`:

*   `bun dev`: Starts the development server.
*   `bun run build`: Builds the application for production.
*   `bun start`: Starts the production server.
*   `bun lint`: Runs the linter.

## Key Directories and Files
*   `app/`: Contains the application routes and views (App Router).
    *   `page.tsx`: The main game board and game loop.
    *   `layout.tsx`: The root layout.
    *   `globals.css`: Global styles.
*   `components/`: React components.
    *   `Card.tsx`: Reusable playing card component with SVG suits.
*   `utils/`: Helper functions.
    *   `blackjack.ts`: Game logic (deck generation, shuffling, scoring).
*   `public/`: Static assets.
*   `next.config.ts`: Next.js configuration.


## Development Conventions
*   **Routing:** Uses Next.js App Router (file-system based routing in `app/`).
*   **Styling:** Utility-first CSS using Tailwind classes.
*   **Fonts:** Uses `next/font` with the Geist font family.
