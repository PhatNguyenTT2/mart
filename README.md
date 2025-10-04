# Mart - E-commerce Platform

A modern e-commerce platform built with React, Vite, and TailwindCSS.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📋 Important Documentation

**⚠️ Before converting any Figma designs to code, please read:**
- **[FIGMA_TO_CODE_GUIDE.md](./FIGMA_TO_CODE_GUIDE.md)** - Complete guide for converting Figma designs following our project structure

## 🏗️ Project Structure

```
src/
├── main.jsx              # Entry point
├── App.jsx               # Root component
├── App.css               # App-level styles
├── index.css             # Global styles
├── screens/              # Screen components
│   └── Header/
│       ├── Header.jsx
│       ├── index.js
│       └── sections/     # Screen sections
└── components/           # Reusable components
```

## 🛠️ Tech Stack

- **React 18** - UI Framework
- **Vite** - Build tool and dev server
- **TailwindCSS** - Utility-first CSS framework
- **React Router** - Navigation
- **ESLint** - Code linting

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
