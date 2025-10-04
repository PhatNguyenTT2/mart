# LoginSignup Page Documentation

## Overview
Trang LoginSignup đã được tạo dựa trên ý tưởng từ Figma design nhưng được điều chỉnh để phù hợp hoàn toàn với design system hiện tại của project.

## Structure

### File Structure
```
src/
├── components/
│   └── LoginSignup/
│       ├── LoginSection.jsx    (Component chính cho login/register)
│       └── index.js            (Barrel export)
├── pages/
│   ├── LoginSignup.jsx         (Page với Header + LoginSection + Footer)
│   └── index.js                (Export LoginSignup page)
└── App.jsx                     (Đã thêm route /login)
```

## Design Adaptation

### Colors (Phù hợp với project)
- Primary Green: `#3bb77e` (buttons, active tabs, links)
- Dark Blue: `#253d4e` (text headings, labels)
- Gray Text: `#7e7e7e` (descriptions, inactive tabs)
- Border: `#ececec` (inputs, containers)
- Background: `#f4f6fa` (page background)
- White: `#ffffff` (form background)

### Typography (Phù hợp với project)
- **Quicksand Bold**: Tab headers (28px), buttons (16px)
- **Lato Regular**: Labels (13px), descriptions (14px), inputs (14px)

### Components

#### 1. LoginSection Component
**Location**: `src/components/LoginSignup/LoginSection.jsx`

**Features**:
- Tab-based interface (Login / Register)
- State management với useState để toggle giữa Login và Register
- Responsive design với max-width 500px, center aligned
- Rounded corners (15px) với subtle shadow
- Active tab indicator với green border bottom

**Login Form Fields**:
- Username or email address (required)
- Password (required)
- Remember me checkbox
- Lost password link
- Submit button

**Register Form Fields**:
- Full Name (required)
- Email address (required)
- Username (required)
- Password (required)
- Confirm Password (required)
- Terms & Conditions checkbox
- Submit button

**Styling Features**:
- Input height: 50px với rounded 8px
- Focus state: Green border (#3bb77e)
- Hover effects trên buttons
- Proper spacing với space-y-5
- Checkbox custom styling với accent color

#### 2. LoginSignup Page
**Location**: `src/pages/LoginSignup.jsx`

**Structure**:
```jsx
<>
  <Header />
  <div className="min-h-[60vh] bg-[#f4f6fa]">
    <LoginSection />
  </div>
  <Footer />
</>
```

**Features**:
- Includes Header component (navigation)
- Background màu #f4f6fa để tạo contrast
- Min-height 60vh để đảm bảo có đủ không gian
- Includes Footer component

## Routing

### Route Configuration
**Path**: `/login`
**Component**: `<LoginSignup />`

**App.jsx Routes**:
```jsx
<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/login" element={<LoginSignup />} />
</Routes>
```

## Usage

### Accessing the Page
- URL: `http://localhost:5173/login`
- Navigate từ components khác: 
  ```jsx
  import { Link } from 'react-router-dom';
  <Link to="/login">Login</Link>
  ```

### Tab Switching
- Click vào "Login" tab để hiển thị login form
- Click vào "Register" tab để hiển thị register form
- Active tab có màu xanh (#3bb77e) và border bottom

## Form Validation
Currently, forms are set up with proper HTML5 validation:
- Required fields marked with `*`
- Email input type for email validation
- Password input type for security
- Checkbox for terms acceptance

**Future Enhancement Suggestions**:
- Add client-side validation với error messages
- Add backend API integration
- Add loading states
- Add success/error notifications
- Add password strength indicator
- Add social login options

## Responsive Design
- Container max-width: 500px (centered)
- Padding adjusts on mobile với px-8 trên page
- Form fields full width (w-full)
- Flex layouts cho checkbox và links
- Tab headers wrap nicely trên mobile

## Color Consistency
Tất cả colors đã được chọn để match với:
- Header colors
- Footer colors
- Product grid colors
- Button styles từ các components khác
- Overall brand identity (#3bb77e primary green)

## Next Steps
1. ✅ Route đã được setup tại `/login`
2. ✅ Design hoàn toàn phù hợp với project
3. ✅ Header và Footer đã được integrate
4. 🔄 Có thể thêm form validation logic
5. 🔄 Có thể thêm API integration
6. 🔄 Có thể thêm link "Login" vào Header navigation
