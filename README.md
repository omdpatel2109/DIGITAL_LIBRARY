# BookNest – Book Discovery & Personal Reading Companion

BookNest is a book discovery and personal reading app built with Next.js, React, TypeScript, and Tailwind CSS. Users can explore books, manage a personal library, track reading progress, write reviews, compare books, and view reading analytics.

## Main Features

- **Authentication:** Demo login using DummyJSON.
- **Book Discovery:** Search and filter books by title, author, ISBN, genre, language, and year.
- **Book & Author Details:** View available descriptions, editions, ratings, covers, and author information.
- **My Library:** Save books, update reading status, mark favourites, and organize collections.
- **Reading Tracker:** Record progress, add notes and reviews, and set yearly reading goals.
- **Compare Books:** Add and compare up to four books.
- **Analytics:** View reading statistics, genre information, completion trends, and goal progress.

## Technology Stack

- Next.js 16.5.1 and React 19
- TypeScript
- Tailwind CSS 4
- TanStack Query 5
- Axios
- Recharts
- Lucide React
- Open Library API for book data
- DummyJSON for demo authentication

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

Other available commands:

```bash
npm run build
npm run start
npm run lint
```

## Application Structure

- `app/` – App routes, layouts, providers, and API proxy.
- `components/` – Shared UI components such as Header, SideBar, Loader, EmptyState, and ErrorMessage.
- `features/` – Feature-specific components, hooks, types, and utilities for books, library, tracker, analytics, and other sections.
- `api/` – Functions for calling book, author, and authentication APIs.
- `lib/` – Axios clients and shared configuration.

## Design Decisions

- The project uses a **feature-based structure** to keep related components, hooks, types, and utilities together.
- **TanStack Query** manages API data, caching, loading, and error states.
- Reusable components such as `BookCard`, `Loader`, `ErrorMessage`, `DeleteBox`, and `SuccessMessage` keep the interface consistent.
- Tailwind CSS supports responsive layouts and light/dark themes.
- Open Library metadata can be incomplete, so the UI uses fallbacks when details such as covers, years, or ratings are unavailable.

## API Usage and Data Storage

- **Open Library** provides book search, work details, editions, subjects, covers, and ratings.
- **DummyJSON** provides demo login and authenticated-user information.
- A Next.js API route proxies catalogue GET requests to Open Library. In the current implementation, it validates the DummyJSON access token first.
- Personal library data, reading progress, notes, reviews, goals, favourites, recent searches, and comparison data are stored in browser `localStorage`.
- Local data is not synced between devices and can be lost if browser storage is cleared.

## Trade-offs and Known Limitations

- There is no custom backend or database; personal data is stored locally in the browser.
- DummyJSON authentication is for demonstration and is not a production authentication system.
- The Open Library proxy currently depends on a valid DummyJSON token.
- Open Library records may not contain all book or author details.
- The supplied project does not include a configured automated test framework or test script.

## AI-Assisted Work

AI tools were used to help understand framework concepts, investigate errors, suggest code improvements, and assist with documentation. Suggested changes were reviewed against the project code; AI assistance does not mean the whole application was generated or automatically tested.

## Test Checklist

- [ ] Install dependencies and run the app.
- [ ] Test login, invalid credentials, and logout.
- [ ] Search books and test filters, sorting, pagination, and clearing search.
- [ ] Open book and author detail pages.
- [ ] Add books to the library, change status, and mark favourites.
- [ ] Test comparison add/remove and the four-book limit.
- [ ] Save reading progress and test notes, reviews, and delete confirmation.
- [ ] Set a reading goal and check analytics and streak updates.
- [ ] Refresh the app and confirm local data persists.
- [ ] Run `npm run lint` and `npm run build`.