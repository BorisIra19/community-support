# community-support-frontend

A community support platform frontend application for managing requests and responses.

## Project Overview

**community-support-frontend** is a React-based web application designed to help communities share support requests and responses. It provides a user-friendly interface for managing requests, viewing responses, and building community connections.

## Features

- 🤝 Community Support Requests
- 💬 Response Management
- 👤 User Profiles
- 🔐 Authentication & Authorization
- 📱 Responsive Design
- ⚙️ Admin Dashboard

## Tech Stack

- **Frontend Framework:** React 18.2
- **Language:** TypeScript 5.3
- **Router:** React Router 6.20
- **Build Tool:** Vite 5.0
- **HTTP Client:** Axios
- **Styling:** CSS-in-JS (Inline Styles)

## Installation

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Setup

1. Clone the repository:
```bash
cd C:\Users\boris\your-project-folder
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The app will open at `http://localhost:3000`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier
- `npm run type-check` - Check TypeScript types

## Project Structure

```
src/
├── assets/          # Images and icons
├── components/      # Reusable components
│   ├── admin/       # Admin-specific components
│   ├── common/      # Common UI components
│   ├── layout/      # Layout components (Navbar, Footer, etc.)
│   ├── requests/    # Request-related components
│   └── responses/   # Response-related components
├── context/         # React Context
├── hooks/           # Custom React hooks
├── pages/           # Page components
├── routes/          # Route configuration
├── services/        # API services
├── styles/          # Global styles
├── types/           # TypeScript type definitions
└── utils/           # Utility functions
```

## Configuration Files

- `vite.config.ts` - Vite configuration
- `tsconfig.json` - TypeScript configuration
- `package.json` - Project metadata and dependencies

## About

Built with ❤️ to support communities and bring people together.

## License

MIT
