# Project 1 - URL Shortener

> **Personal training project** - Learning Next.js 16, React 19 and modern web development.
>
> **Built with Claude Code** - developed with AI-assisted development (Claude Code). I defined the features, reviewed the code and deployed the app.
>
> **Status:** ✅ Complete | [See features →](#features)
>
> **Author:** Jérôme de Boysère ([LinkedIn](https://www.linkedin.com/in/jeromedeboysere/))

A URL shortening application built with Next.js 16 and Prisma. Transform long URLs into short, shareable links with click tracking and custom slug support.

**[View Live Demo on Vercel →](https://nextjs-url-shortener-gamma.vercel.app/)**

## Features

### Implemented

- [x] URL shortening form with validation
- [x] Auto-generated unique slugs (6 characters)
- [x] Custom slug support (optional)
- [x] Copy to clipboard functionality
- [x] Prisma ORM with PostgreSQL (Neon)
- [x] Server Actions for form handling
- [x] Automatic redirection via middleware
- [x] Click tracking with stats page
- [x] Responsive design with shadcn/ui
- [x] Global error boundary
- [x] Deployment on Vercel

## Tech Stack

| Category      | Technologies                       |
| ------------- | ---------------------------------- |
| Framework     | Next.js 16, React 19, TypeScript 5 |
| Database      | Prisma 6, PostgreSQL (Neon)        |
| AI tooling    | Claude Code                        |
| UI Components | shadcn/ui (Radix UI), Lucide React |
| Styling       | Tailwind CSS 4                     |
| Utilities     | clsx, tailwind-merge               |
| Code Quality  | ESLint, Prettier                   |
| Git Hooks     | Husky, lint-staged, Commitlint     |

## Getting Started

### Prerequisites

- Node.js 20+
- pnpm
- PostgreSQL database (or [Neon](https://neon.tech/) free tier, which wakes up automatically on the first request)

### Installation

```bash
git clone https://github.com/jeromedeboysere/nextjs-url-shortener.git
cd nextjs-url-shortener
pnpm install
```

### Configuration

Create a `.env` file at the project root. The database values below are placeholders: replace them with your own connection strings (Neon console › **Connect**, once with connection pooling for `DATABASE_URL`, once without for `DATABASE_URL_UNPOOLED`).

```env
# Database connection (Prisma)
DATABASE_URL="postgresql://user:password@localhost:5432/url_shortener"
DATABASE_URL_UNPOOLED="postgresql://user:password@localhost:5432/url_shortener"

# Base URL for short links
NEXT_PUBLIC_BASE_URL="http://localhost:3000/"
```

| Variable                | Description                                      |
| ----------------------- | ------------------------------------------------ |
| `DATABASE_URL`          | PostgreSQL pooled connection string (app)        |
| `DATABASE_URL_UNPOOLED` | PostgreSQL direct connection string (migrations) |
| `NEXT_PUBLIC_BASE_URL`  | Base URL for generated short links               |

On Vercel, both database variables are set automatically by the Neon integration (**Storage › Neon**). The `vercel-build` script runs `prisma migrate deploy`, so the tables are created on deployment.

### Database Setup

```bash
pnpm prisma generate
pnpm prisma migrate deploy
```

`migrate deploy` applies the versioned migrations from `prisma/migrations`, exactly as the `vercel-build` script does in production. When you change `schema.prisma`, create a new migration with `pnpm prisma migrate dev`.

### Development

```bash
pnpm dev
```

The application will be available at `http://localhost:3000`.

## Project Structure

```
app/              Next.js App Router pages
components/       React components
  ui/             shadcn/ui base components
lib/              Utilities and helpers
prisma/           Database schema and migrations
```

## Scripts

| Command              | Description               |
| -------------------- | ------------------------- |
| `pnpm dev`           | Start development server  |
| `pnpm build`         | Build for production      |
| `pnpm start`         | Start production server   |
| `pnpm lint`          | Run ESLint                |
| `pnpm lint:fix`      | Run ESLint with auto-fix  |
| `pnpm format`        | Format code with Prettier |
| `pnpm format:check`  | Check code formatting     |
| `pnpm prisma studio` | Open Prisma database GUI  |

## Git Hooks

This project uses **Husky** to enforce code quality before commits and pushes:

| Hook         | Trigger      | Action                              |
| ------------ | ------------ | ----------------------------------- |
| `pre-commit` | `git commit` | TypeScript check + lint-staged      |
| `commit-msg` | `git commit` | Validate commit message format      |
| `pre-push`   | `git push`   | Full production build (like Vercel) |

### Commit Message Format

This project follows [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add new feature
fix: resolve bug
docs: update documentation
style: formatting changes
refactor: code restructuring
test: add tests
chore: maintenance tasks
```

## How It Works

1. User enters a long URL in the form
2. Optionally toggle custom slug mode to create a personalized short link
3. Server generates a unique 6-character slug (or validates custom slug)
4. Short URL is stored in PostgreSQL via Prisma
5. User receives the shortened URL in a modal dialog
6. When someone visits the short URL, they are redirected to the original

## License

MIT
