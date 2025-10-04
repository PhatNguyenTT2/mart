# Figma to Code Conversion Guide

## Project Structure Overview

This document outlines the standard structure and conventions for converting Figma designs into React code for this project.

---

## Table of Contents
1. [Project Architecture](#project-architecture)
2. [File Structure Standards](#file-structure-standards)
3. [Naming Conventions](#naming-conventions)
4. [Component Development Guidelines](#component-development-guidelines)
5. [Styling Guidelines](#styling-guidelines)
6. [Step-by-Step Conversion Process](#step-by-step-conversion-process)
7. [Best Practices](#best-practices)
8. [Common Patterns](#common-patterns)

---

## Project Architecture

### Core Files Structure
```
src/
├── main.jsx              # Entry point - DO NOT modify structure
├── App.jsx               # Root component - imports main screens
├── App.css               # App-level styles
├── index.css             # Global styles (Tailwind directives, resets)
├── assets/               # Static assets (images, icons, fonts)
├── screens/              # Main screen components
│   └── [ScreenName]/
│       ├── [ScreenName].jsx
│       ├── index.js
│       └── sections/     # Screen sections/sub-components
│           └── [SectionName]/
│               ├── [SectionName].jsx
│               └── index.js
└── components/           # Reusable components (future)
```

### Technology Stack
- **Framework**: React 18
- **Build Tool**: Vite
- **Styling**: TailwindCSS + Custom CSS
- **Utilities**: clsx, tailwind-merge

---

## File Structure Standards

### 1. Entry Point (`main.jsx`)
**Purpose**: Application bootstrap - renders the root App component

```jsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

createRoot(document.getElementById("app")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
```

**Rules**:
- ✅ DO: Keep this file minimal
- ❌ DON'T: Add business logic or additional imports

---

### 2. Root Component (`App.jsx`)
**Purpose**: Main application component that orchestrates screens

```jsx
import { Header } from "./screens/Header";
import "./App.css";

function App() {
  return (
    <>
      <Header />
      {/* Add more screens here */}
    </>
  );
}

export default App;
```

**Rules**:
- ✅ DO: Use default export
- ✅ DO: Import screen-level components
- ✅ DO: Import App.css for app-level styles
- ❌ DON'T: Add complex logic here

---

### 3. Global Styles (`index.css`)
**Purpose**: Global CSS, Tailwind directives, and CSS resets

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

* {
  -webkit-font-smoothing: antialiased;
  box-sizing: border-box;
}

/* Global resets and base styles */
html,
body {
  margin: 0px;
  height: 100%;
}

/* Add global utility classes here */
```

**Rules**:
- ✅ DO: Include Tailwind directives at the top
- ✅ DO: Add global resets and base styles
- ✅ DO: Define global utility classes
- ❌ DON'T: Add component-specific styles

---

### 4. App Styles (`App.css`)
**Purpose**: App-level component styles

```css
/* App-specific styles */
#root {
  width: 100%;
  margin: 0 auto;
}

/* Add app-level layout styles here */
```

---

## Naming Conventions

### Files and Folders
- **Screens**: PascalCase (e.g., `Header`, `ProductListing`, `UserProfile`)
- **Sections**: PascalCase with "Section" suffix (e.g., `NavigationSection`, `SearchBarSection`)
- **Components**: PascalCase (e.g., `Button`, `Card`, `Modal`)
- **Files**: Match component name (e.g., `Header.jsx`, `NavigationSection.jsx`)
- **Index files**: Always lowercase `index.js` or `index.jsx`

### Components
- **Named exports**: Use PascalCase and match filename
  ```jsx
  export const NavigationSection = () => { ... }
  ```
- **Default exports**: Use for App.jsx only
  ```jsx
  export default App;
  ```

---

## Component Development Guidelines

### Screen Component Structure

```
src/screens/[ScreenName]/
├── [ScreenName].jsx      # Main screen component
├── index.js              # Export file
└── sections/             # Screen sections
    ├── [Section1]/
    │   ├── [Section1].jsx
    │   └── index.js
    └── [Section2]/
        ├── [Section2].jsx
        └── index.js
```

**Example: Header Screen**
```jsx
// src/screens/Header/Header.jsx
import React from "react";
import { HeaderSection } from "./sections/HeaderSection";
import { NavigationSection } from "./sections/NavigationSection";
import { SearchBarSection } from "./sections/SearchBarSection";

export const Header = () => {
  return (
    <div className="flex flex-col items-center gap-[30px] relative">
      <NavigationSection />
      <SearchBarSection />
      <HeaderSection />
    </div>
  );
};
```

```jsx
// src/screens/Header/index.js
export { Header } from "./Header";
```

---

### Section Component Structure

**Example: NavigationSection**
```jsx
// src/screens/Header/sections/NavigationSection/NavigationSection.jsx
import React from "react";

export const NavigationSection = () => {
  // Component logic and state
  const navItems = [
    { label: "About Us", href: "#about" },
    { label: "My Account", href: "#account" },
  ];

  return (
    <nav className="flex flex-col items-start pt-2.5 pb-[11px] px-[154px] relative">
      {/* Component JSX */}
    </nav>
  );
};
```

```jsx
// src/screens/Header/sections/NavigationSection/index.js
export { NavigationSection } from "./NavigationSection";
```

---

## Styling Guidelines

### TailwindCSS Usage

#### 1. Layout Classes
```jsx
// Flexbox
className="flex flex-col items-center justify-between gap-4"

// Grid
className="grid grid-cols-3 gap-6"

// Positioning
className="relative absolute top-0 left-0"
```

#### 2. Spacing
```jsx
// Padding
className="p-4 px-6 py-2 pt-8 pb-4 pl-2 pr-3"

// Margin
className="m-4 mx-auto my-6 mt-8 mb-4 ml-2 mr-3"

// Gap
className="gap-4 gap-x-6 gap-y-2"
```

#### 3. Sizing
```jsx
// Width
className="w-full w-1/2 w-[600px] max-w-[1920px]"

// Height
className="h-full h-screen h-[52.17px] min-h-[400px]"
```

#### 4. Typography
```jsx
// Font family (defined in Tailwind config or custom)
className="[font-family:'Lato',Helvetica]"

// Font size and weight
className="text-[13px] font-normal font-bold"

// Line height and tracking
className="leading-[13px] tracking-[0]"

// Text alignment and decoration
className="text-center text-left whitespace-nowrap"
```

#### 5. Colors
```jsx
// Text color
className="text-[#7e7e7e] hover:text-[#3bb77e]"

// Background color
className="bg-white bg-[#3bb77e]"

// Border color
className="border-[#ececec] border-2 border-solid"
```

#### 6. Effects
```jsx
// Shadow
className="shadow-lg shadow-md"

// Rounded corners
className="rounded rounded-lg rounded-[8px]"

// Opacity
className="opacity-50 hover:opacity-100"

// Transitions
className="transition-colors transition-all duration-300"
```

### Custom CSS Usage
**When to use custom CSS:**
- Complex animations
- Specific browser hacks
- Styles not easily achievable with Tailwind

**Where to place:**
- Component-specific: Create a separate `.css` file next to component
- Reusable: Add to `index.css` or `App.css`

---

## Step-by-Step Conversion Process

### Step 1: Analyze Figma Design
1. Identify main screens (pages)
2. Break down each screen into logical sections
3. Identify reusable components
4. Note design system elements (colors, fonts, spacing)

### Step 2: Create Screen Structure
```bash
# Create new screen folder
src/screens/[ScreenName]/
```

1. Create main screen component file: `[ScreenName].jsx`
2. Create index.js export file
3. Create `sections/` folder for sub-components

### Step 3: Create Section Components
For each major section in the Figma design:

1. Create section folder: `sections/[SectionName]/`
2. Create component file: `[SectionName].jsx`
3. Create index.js export file

### Step 4: Extract Design Tokens from Figma

#### Colors
```jsx
// Copy exact hex codes from Figma
text-[#7e7e7e]
bg-[#3bb77e]
border-[#ececec]
```

#### Typography
```jsx
// Font families (add to tailwind.config.js if needed)
[font-family:'Lato',Helvetica]

// Font sizes - use exact px values from Figma
text-[13px]
text-[16px]

// Line heights
leading-[13px]
leading-[20px]
```

#### Spacing
```jsx
// Use exact px values from Figma
gap-[30px]
px-[154px]
pt-2.5
pb-[11px]
```

### Step 5: Implement Component Structure

#### Basic Component Template
```jsx
import React from "react";

export const ComponentName = () => {
  // 1. State management
  const [state, setState] = React.useState();

  // 2. Event handlers
  const handleClick = (e) => {
    // Handle events
  };

  // 3. Data (from Figma)
  const items = [
    { label: "Item 1", href: "#item1" },
    { label: "Item 2", href: "#item2" },
  ];

  // 4. JSX return
  return (
    <div className="flex flex-col">
      {/* Component content */}
    </div>
  );
};
```

### Step 6: Extract Images and Assets

#### From Figma:
1. Export images at 2x resolution for Retina displays
2. Use PNG for images with transparency
3. Use JPG for photos
4. Use SVG for icons when possible

#### In Code:
```jsx
// Place in public/ or src/assets/
<img 
  src="https://c.animaapp.com/YP0auJCm/img/nest@2x.png"
  alt="Descriptive alt text"
  className="w-[170px] h-[52.17px] object-cover"
/>
```

### Step 7: Implement Interactions

#### Hover States
```jsx
className="hover:text-[#3bb77e] transition-colors"
```

#### Click Handlers
```jsx
<button onClick={handleClick} className="...">
  Click me
</button>
```

#### Form Handling
```jsx
const [value, setValue] = useState("");

const handleSubmit = (e) => {
  e.preventDefault();
  // Handle form submission
};

<form onSubmit={handleSubmit}>
  <input 
    value={value}
    onChange={(e) => setValue(e.target.value)}
  />
</form>
```

### Step 8: Add Accessibility

```jsx
// Semantic HTML
<nav role="navigation" aria-label="Main navigation">
  <ul role="list">
    <li>...</li>
  </ul>
</nav>

// Alt text for images
<img src="..." alt="Descriptive text" />

// ARIA labels
<button aria-label="Close menu">X</button>
```

### Step 9: Test Responsiveness
```jsx
// Use Tailwind responsive prefixes
className="px-4 md:px-[154px] lg:px-[200px]"
className="text-sm md:text-base lg:text-lg"
```

### Step 10: Import to App.jsx
```jsx
import { NewScreen } from "./screens/NewScreen";

function App() {
  return (
    <>
      <Header />
      <NewScreen />
    </>
  );
}
```

---

## Best Practices

### Code Organization
✅ **DO:**
- Keep components small and focused
- Extract repeated logic into custom hooks
- Use meaningful variable and function names
- Group related styles together
- Comment complex logic

❌ **DON'T:**
- Create monolithic components
- Hardcode values that could be variables
- Mix business logic with presentation
- Nest components more than 3 levels deep

### Performance
✅ **DO:**
- Use React.memo for expensive components
- Lazy load images with loading="lazy"
- Optimize images before using
- Use CSS transforms for animations

❌ **DON'T:**
- Create new objects/arrays in render
- Use inline functions in loops
- Forget to clean up effects

### Accessibility
✅ **DO:**
- Use semantic HTML elements
- Add ARIA labels when needed
- Ensure keyboard navigation works
- Provide alt text for images
- Use sufficient color contrast

❌ **DON'T:**
- Use divs for everything
- Remove focus outlines without replacement
- Forget about screen readers

---

## Common Patterns

### Pattern 1: List Rendering with Data
```jsx
export const NavigationSection = () => {
  const navItems = [
    { label: "About Us", href: "#about" },
    { label: "My Account", href: "#account" },
  ];

  return (
    <nav>
      <ul>
        {navItems.map((item, index) => (
          <li key={index}>
            <a href={item.href}>{item.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
};
```

### Pattern 2: Conditional Rendering
```jsx
export const Badge = ({ count }) => {
  return (
    <div>
      {count > 0 && (
        <span className="badge">{count}</span>
      )}
    </div>
  );
};
```

### Pattern 3: Icon Components
```jsx
const iconItems = [
  {
    id: "cart",
    icon: "/assets/cart-icon.svg",
    label: "Cart",
    count: 0,
  },
];

return (
  <div>
    {iconItems.map((item) => (
      <div key={item.id}>
        <img src={item.icon} alt={item.label} />
        <span>{item.label}</span>
        {item.count > 0 && <span>{item.count}</span>}
      </div>
    ))}
  </div>
);
```

### Pattern 4: Form Components
```jsx
export const SearchBar = () => {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Search:", query);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search..."
      />
      <button type="submit">Search</button>
    </form>
  );
};
```

### Pattern 5: Layout Containers
```jsx
export const Container = ({ children }) => {
  return (
    <div className="max-w-[1604px] mx-auto px-4">
      {children}
    </div>
  );
};
```

---

## Checklist for Converting a New Screen

Before marking a screen conversion as complete, verify:

- [ ] Screen folder created in `src/screens/`
- [ ] Main screen component created with proper naming
- [ ] Index.js export file created
- [ ] All sections identified and created in `sections/` folder
- [ ] Each section has its own folder with component + index.js
- [ ] All images extracted and optimized
- [ ] Exact Figma measurements used for spacing/sizing
- [ ] Colors match Figma design exactly
- [ ] Typography matches (font family, size, weight, line-height)
- [ ] Hover states implemented
- [ ] Click handlers added where needed
- [ ] Forms have proper state management
- [ ] Accessibility attributes added (alt, aria-label, role)
- [ ] Component imported and added to App.jsx
- [ ] Tested in browser for visual accuracy
- [ ] Code reviewed for best practices
- [ ] No console errors or warnings

---

## Quick Reference

### File Creation Commands
```bash
# Create new screen
mkdir -p src/screens/ScreenName/sections
touch src/screens/ScreenName/ScreenName.jsx
touch src/screens/ScreenName/index.js

# Create new section
mkdir src/screens/ScreenName/sections/SectionName
touch src/screens/ScreenName/sections/SectionName/SectionName.jsx
touch src/screens/ScreenName/sections/SectionName/index.js
```

### Import/Export Pattern
```jsx
// Component file: NavigationSection.jsx
export const NavigationSection = () => { ... }

// Index file: index.js
export { NavigationSection } from "./NavigationSection";

// Usage in parent:
import { NavigationSection } from "./sections/NavigationSection";
```

### Common TailwindCSS Classes
```jsx
// Flexbox Layout
"flex flex-col items-center justify-between gap-4"

// Responsive Width
"w-full md:w-1/2 lg:w-[600px]"

// Padding/Margin
"px-4 py-2 mx-auto"

// Text Styling
"text-[#7e7e7e] text-[13px] font-normal leading-[13px]"

// Hover Effects
"hover:text-[#3bb77e] transition-colors"

// Border
"border border-[#ececec] border-solid rounded"
```

---

## Resources

### Documentation
- [React Documentation](https://react.dev)
- [TailwindCSS Documentation](https://tailwindcss.com/docs)
- [Vite Documentation](https://vitejs.dev)

### Tools
- [Figma](https://figma.com) - Design source
- [React DevTools](https://react.dev/learn/react-developer-tools) - Debugging
- [TailwindCSS IntelliSense](https://marketplace.visualstudio.com/items?itemName=bradlc.vscode-tailwindcss) - VS Code extension

---

## Support

For questions or clarifications about this guide, please contact the project lead or open an issue in the project repository.

---

**Last Updated**: October 4, 2025
**Version**: 1.0.0
