# README - First Read

## Project Overview
This is a Next.js 14 project with the following structure:

```
outputs/
├── package.json
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
├── postcss.config.js
├── env.example
├── CHECKLIST.md
├── PROJECT_SUMMARY.md
├── FINAL_DELIVERY_NOTE.md
├── README_FIRST.md (this file)
├── public/
│   ├── sitemap.xml
│   └── robots.txt
└── src/
    ├── app/       (16 pages)
    ├── components/ (30+ components)
    ├── lib/       (helper utilities)
    └── data/      (practice-areas.ts, articles.ts)
```

## Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment
```bash
cp env.example .env
# Edit .env with your configuration
```

### 3. Run Development Server
```bash
npm run dev
```
Visit http://localhost:3000 to see the project.

### 4. Build for Production
```bash
npm run build
```

### 5. Start Production Server
```bash
npm run start
```

## Project Structure Details

### `app/` Directory
Contains 16 page files using Next.js App Router. Each file represents a page in the application.

### `components/` Directory
Contains 30+ reusable UI components including:
- Buttons, forms, cards, modals
- Navigation components
- Data display components

### `lib/` Directory
Contains helper utilities and functions in `utils.ts`.

### `data/` Directory
Contains project data files:
- `practice-areas.ts` - Practice area definitions
- `articles.ts` - Article data

### `public/` Directory
Static assets including:
- `sitemap.xml` - Site map for search engines
- `robots.txt` - Robot directives for search engines

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server with auto-reload |
| `npm run build` | Build the project for production |
| `npm run start` | Start production server |
| `npm run lint` | lint the codebase |

## Configuration Files

- **tailwind.config.js** - Tailwind CSS configuration with dark mode
- **tsconfig.json** - TypeScript configuration paths and settings
- **postcss.config.js** - PostCSS configuration with Tailwind and Autoprefixer
- **next.config.js** - Next.js configuration

## Important Notes
- This project uses TypeScript - ensure all new code is type-safe
- Tailwind CSS is configured for dark mode (`darkMode: "class"`)
- All components should be built as reusable TypeScript components
- Follow the existing code patterns and conventions