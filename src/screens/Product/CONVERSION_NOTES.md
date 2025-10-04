# Product Screen - Figma to Code Conversion Notes

## Overview
Product screen contains a category filter tablist and product grid display. This document covers the Figma design conversion process following the project's FIGMA_TO_CODE_GUIDE.md standards.

---

## Figma Design Reference
- **File**: 97--Ecommerce-Landing-Page-With-Dashboard--Community-
- **Node IDs**:
  - Tablist: `6649-7709`
- **Design URL**: https://www.figma.com/design/W4l4dHgVfLqRjHs3mgsXQM/97--Ecommerce-Landing-Page-With-Dashboard--Community-?node-id=6649-7709

---

## Structure

```
src/screens/Product/
├── Product.jsx                 # Main product screen container
├── index.js                    # Export barrel file
├── CONVERSION_NOTES.md         # This file
└── sections/
    └── TablistSection/
        ├── TablistSection.jsx  # Category filter tabs
        └── index.js            # Export barrel file
```

---

## Components

### 1. Product (Main Container)
**File**: `Product.jsx`

**Purpose**: Main screen container for product listing with category filtering

**Structure**:
```jsx
<div className="flex flex-col items-center w-full px-4 py-8">
  <div className="w-full max-w-[1268px]">
    <TablistSection />
    {/* Product grid will be added here */}
  </div>
</div>
```

**Styling**:
- Max width: 1268px (matches Figma design width)
- Centered with `items-center`
- Padding: 4 (16px) horizontal, 8 (32px) vertical

---

### 2. TablistSection
**File**: `sections/TablistSection/TablistSection.jsx`

**Purpose**: Category filter tabs for product filtering

**Props**:
- `onTabChange`: `(tabValue: string) => void` - Optional callback when tab changes

**State**:
- `activeTab`: Tracks currently selected tab (default: "All")

**Categories**:
1. All (default active)
2. Baking material
3. Fresh Fruits
4. Milks & Dairies
5. Meats
6. Vegetables

**Structure**:
```jsx
<div role="tablist" aria-label="Product categories">
  {tabs.map((tab) => (
    <button
      role="tab"
      aria-selected={isActive}
      aria-controls={`${tab.id}-panel`}
    >
      <p>{tab.label}</p>
    </button>
  ))}
</div>
```

**Styling**:
- Container: `flex items-start justify-end gap-[3.1px]`
- Tab height: 26px
- Tab padding-right: 10px
- Border radius: 4px
- Font: Quicksand SemiBold 16px
- Line height: 24px
- Active color: #3bb77e (primary green)
- Inactive color: #253d4e (dark)
- Hover: Opacity 90% (active), color change to green (inactive)

**Accessibility**:
- `role="tablist"` on container
- `role="tab"` on each tab button
- `aria-selected` indicates active state
- `aria-controls` links to panel (for future product grid)
- `aria-label` describes the tablist purpose

---

## Design Tokens

### Typography
```css
/* Tab labels */
font-family: 'Quicksand', sans-serif;
font-weight: 600; /* SemiBold */
font-size: 16px;
line-height: 24px;
text-align: center;
white-space: nowrap;
```

### Colors
```css
/* Active tab */
--tab-active: #3bb77e;

/* Inactive tab */
--tab-inactive: #253d4e;

/* Hover states */
--tab-hover-active: opacity 90%;
--tab-hover-inactive: #3bb77e;
```

### Spacing
```css
/* Tab gap */
--tab-gap: 3.1px;

/* Tab padding */
--tab-padding-right: 10px;

/* Container height */
--tablist-height: 26px;

/* Max container width */
--product-max-width: 1268px;
```

### Border Radius
```css
/* Tab corners */
--tab-border-radius: 4px;
```

---

## State Management

### Active Tab State
- **Initial State**: "All"
- **Update Trigger**: User clicks on tab button
- **State Flow**: 
  1. User clicks tab
  2. `handleTabClick(tabValue)` called
  3. `setActiveTab(tabValue)` updates state
  4. Optional `onTabChange(tabValue)` callback fired
  5. Component re-renders with new active state

### Tab Data Structure
```javascript
const tabs = [
  { id: "all", label: "All", value: "All" },
  { id: "baking", label: "Baking material", value: "Baking material" },
  { id: "fruits", label: "Fresh Fruits", value: "Fresh Fruits" },
  { id: "dairy", label: "Milks & Dairies", value: "Milks & Dairies" },
  { id: "meats", label: "Meats", value: "Meats" },
  { id: "vegetables", label: "Vegetables", value: "Vegetables" },
];
```

---

## Implementation Details

### Responsive Considerations
- Tablist uses `justify-end` to align tabs to the right
- Tabs use `whitespace-nowrap` to prevent text wrapping
- Container max-width ensures proper layout on large screens
- Future: May need horizontal scroll or dropdown for mobile

### Interaction Patterns
1. **Click**: Changes active tab and triggers filter
2. **Hover**: Visual feedback (opacity or color change)
3. **Focus**: Keyboard navigation ready (button elements)

### Future Enhancements
- Product grid component integration
- Filter logic to show/hide products based on active tab
- Horizontal scroll for mobile devices
- Active tab underline or border indicator
- Keyboard arrow navigation between tabs

---

## Testing Checklist

### Visual Testing
- [ ] All 6 tabs render correctly
- [ ] "All" tab is active (green) by default
- [ ] Inactive tabs are dark gray (#253d4e)
- [ ] Active tab is green (#3bb77e)
- [ ] Tab spacing matches design (3.1px gap)
- [ ] Font weight is SemiBold (600)
- [ ] Font size is 16px with 24px line height
- [ ] Border radius is 4px on tabs

### Interaction Testing
- [ ] Clicking a tab makes it active
- [ ] Previously active tab becomes inactive
- [ ] Hover shows opacity change on active tabs
- [ ] Hover shows color change on inactive tabs
- [ ] Only one tab can be active at a time
- [ ] Tab button cursor shows pointer

### Accessibility Testing
- [ ] Tablist has proper ARIA role
- [ ] Each tab has proper ARIA role
- [ ] `aria-selected` updates correctly
- [ ] `aria-controls` links to future panel
- [ ] Keyboard focus is visible
- [ ] Screen reader announces tab changes

### State Management Testing
- [ ] Initial state is "All"
- [ ] State updates on tab click
- [ ] `onTabChange` callback fires (if provided)
- [ ] State persists across re-renders
- [ ] No console errors

---

## TODOs

### Immediate
- [x] Create Product screen structure
- [x] Create TablistSection component
- [x] Implement tab state management
- [x] Add accessibility attributes
- [ ] Add Product component to App.jsx

### Future
- [ ] Create product grid component
- [ ] Implement filter logic based on active tab
- [ ] Add product data structure
- [ ] Add product cards
- [ ] Implement responsive layout for mobile
- [ ] Add horizontal scroll or dropdown for small screens
- [ ] Add loading states for product data
- [ ] Add empty state for filtered results
- [ ] Add keyboard arrow navigation
- [ ] Add active tab underline/border indicator

---

## Conversion Process

### Steps Followed
1. ✅ Analyzed Figma design node (6649-7709)
2. ✅ Retrieved metadata via `mcp_figma2_get_metadata`
3. ✅ Retrieved code via `mcp_figma2_get_code`
4. ✅ Retrieved screenshot via `mcp_figma2_get_screenshot`
5. ✅ Created Product folder structure
6. ✅ Created Product.jsx main container
7. ✅ Created TablistSection component
8. ✅ Implemented tab state management
9. ✅ Added hover effects and transitions
10. ✅ Added accessibility attributes
11. ✅ Created export barrel files
12. ✅ Created documentation (this file)
13. ⏳ Integration with App.jsx (pending)

### Design Decisions
- **State Location**: Placed in TablistSection for encapsulation, with optional callback for parent communication
- **Tab Data**: Array-driven for easy maintenance and extensibility
- **Styling**: Exact Figma measurements preserved (3.1px gap, 26px height)
- **Accessibility**: Full ARIA support for screen readers
- **Hover Effects**: Added for better UX (not in Figma but industry standard)
- **Responsive**: Right-aligned for desktop, will need mobile adaptations

---

## Notes
- Follows project's FIGMA_TO_CODE_GUIDE.md conventions
- Uses Tailwind CSS for all styling
- Font Quicksand must be loaded in index.html or App.css
- Component is ready for integration with product data
- Future product grid will use `aria-controls` from tabs
