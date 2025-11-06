# QA Automation E-Learning Portal

A comprehensive e-learning platform for QA Automation testers to practice and master automation testing concepts from basic to advanced levels.

## Features

- **Authentication System**: Signup and login with localStorage support
  - Default credentials: Username: `Automation`, Password: `Test@123`
  - Support for creating new user accounts

- **13 Exercise Modules** covering:
  1. **Input Fields** - Text, email, password, number, textarea, disabled/readonly inputs
  2. **Buttons** - Primary, secondary, disabled, double-click, right-click, loading states
  3. **Radio Buttons** - Single selection groups, pre-selected options
  4. **Dropdown** - Single select, multi-select, searchable dropdowns
  5. **Window Handling** - Opening new windows/tabs, switching between windows
  6. **Alerts** - JavaScript alerts, confirms, prompts, Bootstrap alerts
  7. **Frames** - Iframes, nested frames, interacting with frame content
  8. **Drag & Drop** - Dragging elements to drop zones
  9. **Slider** - Range sliders, dual handles, volume controls
  10. **Tables** - Simple tables, sortable columns, pagination, row selection
  11. **Forms** - Complete form handling with validation
  12. **Calendar** - Date pickers, date ranges, time pickers
  13. **File Upload** - Single/multiple file upload, drag-drop, file validation

- **Each Exercise Includes**:
  - Detailed documentation
  - Common automation scenarios
  - Locator strategies with code examples
  - Interactive real-time examples
  - Mobile responsive design

## Tech Stack

- **React 18** - UI framework
- **React Router DOM** - Navigation and routing
- **Bootstrap 5** - Responsive UI components
- **React Toastify** - Toast notifications
- **Axios** - HTTP client (ready for future API integration)
- **React DatePicker** - Calendar component
- **Vite** - Build tool and dev server

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

## Usage

1. **Sign Up** or **Login** with default credentials:
   - Username: `Automation`
   - Password: `Test@123`

2. Browse the **Home** page to see all 13 exercise modules

3. Click on any exercise card to navigate to detailed practice page

4. Each exercise page contains:
   - Documentation section with learning objectives
   - Common automation scenarios
   - Code examples for locator strategies
   - Interactive examples to practice automation

## Project Structure

```
portal/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   └── ProtectedRoute.jsx
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── Signup.jsx
│   │   ├── Home.jsx
│   │   └── exercises/
│   │       ├── Input.jsx
│   │       ├── Button.jsx
│   │       ├── Radio.jsx
│   │       ├── Dropdown.jsx
│   │       ├── Window.jsx
│   │       ├── Alert.jsx
│   │       ├── Frame.jsx
│   │       ├── DragDrop.jsx
│   │       ├── Slider.jsx
│   │       ├── Table.jsx
│   │       ├── Form.jsx
│   │       ├── Calendar.jsx
│   │       └── FileUpload.jsx
│   ├── utils/
│   │   └── auth.js
│   ├── styles/
│   │   └── App.css
│   ├── App.jsx
│   └── main.jsx
├── package.json
└── README.md
```

## LocalStorage Keys

- `users` - Array of user objects (username, password)
- `currentUser` - Currently logged-in user object

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Edge
- Safari

## Mobile Responsive

The application is fully responsive and optimized for:
- Mobile devices (320px+)
- Tablets (768px+)
- Desktops (1024px+)

## Future Enhancements

- Add more exercise scenarios
- Integration with real automation testing tools
- Progress tracking
- Quiz/skill assessment
- Code generator for automation scripts

## License

This project is created for educational purposes.

## Author

Created to help QA Automation testers master automation testing skills through hands-on practice.

