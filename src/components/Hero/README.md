# Hero Section - Carousel Implementation

## ✅ Completed Features

### 1. **HeroSelectionSection Component**
- Carousel indicator dots with active/inactive states
- Click handlers for slide navigation
- Dynamic rendering based on `totalSlides` prop
- Accessibility features (aria-label, aria-current)
- Smooth transitions

**Location**: `src/screens/Hero/sections/HeroSelectionSection/`

### 2. **Hero Carousel Functionality**
- State management with React `useState`
- 2 slides with different background images
- Smooth transitions (500ms)
- Conditional content rendering:
  - Slide 1: Background only (no text)
  - Slide 2: Title + Newsletter form
- Background images loaded from Figma API

**Location**: `src/screens/Hero/Hero.jsx`

### 3. **Background Images**
- 2 high-quality background images exported from Figma
- Instructions provided for local download
- URLs documented in `src/assets/HERO_IMAGES.md`

## 📋 Next Steps

### Immediate Action Required
1. **Download Background Images**
   ```bash
   # Navigate to project root
   cd e:/UIT/da1/mart
   
   # Download slide 1 background (vegetables and nuts)
   curl "https://www.figma.com/api/mcp/asset/557891e2-5cc4-4efa-9094-0b2f555c73c2" -o src/assets/hero-bg-1.jpg
   
   # Download slide 2 background (fresh vegetables)
   curl "https://www.figma.com/api/mcp/asset/71f60e08-080e-4174-911e-c612e4144c95" -o src/assets/hero-bg-2.jpg
   ```

2. **Update Hero.jsx to use local images**
   ```jsx
   // Change this:
   const SLIDE_BACKGROUNDS = [
     "https://www.figma.com/api/mcp/asset/...",
     "https://www.figma.com/api/mcp/asset/...",
   ];
   
   // To this:
   import heroBg1 from "../../assets/hero-bg-1.jpg";
   import heroBg2 from "../../assets/hero-bg-2.jpg";
   
   const SLIDE_BACKGROUNDS = [heroBg1, heroBg2];
   ```

### Optional Enhancements
- Add auto-play (5-second interval)
- Add prev/next arrow buttons
- Add keyboard navigation (arrow keys)
- Add swipe gestures for mobile
- Implement fade/slide transition effects

## 🎨 Design Details

### Carousel Dots
- **Size**: 15px × 15px
- **Gap**: 8px
- **Active**: Filled green (#3bb77e) with border
- **Inactive**: Transparent with dark border (#253d4e)
- **Position**: Bottom center of hero section

### Slides
1. **Slide 1**: Vegetables and nuts background (no overlay)
2. **Slide 2**: Fresh vegetables with title and newsletter form

### Styling
- **Min Height**: 538px
- **Padding**: 100px horizontal, 98.5px vertical
- **Transition**: 500ms smooth

## 🧪 Testing

Run the development server:
```bash
npm run dev
```

Then test:
- ✅ Carousel dots render
- ✅ Clicking dots changes slides
- ✅ Background images switch
- ✅ Content shows/hides based on slide
- ✅ Smooth transitions
- ✅ No console errors

## 📚 Documentation

See `CONVERSION_NOTES.md` for complete implementation details including:
- Component structure
- Design tokens
- Accessibility features
- State management
- Testing checklist
