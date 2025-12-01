# Counter Application

A modern, interactive counter application built with **React**, **TypeScript**, and **Vite**. This application provides a clean and intuitive user interface using Material-UI components for incrementing, decrementing, and resetting a counter.

## 🎯 Features

- **Increment Button (+)**: Increase the counter value by 1
- **Decrement Button (-)**: Decrease the counter value by 1
- **Reset Button**: Reset the counter back to 0
- **Responsive UI**: Beautiful, centered card layout with Material-UI styling
- **Type-Safe**: Built with TypeScript for enhanced code reliability
- **Modern React**: Uses React 19 with hooks (useState) for state management

## 🛠️ Technology Stack

- **Framework**: React 19.2.0
- **Language**: TypeScript 5.9.3
- **Build Tool**: Vite 7.2.4
- **UI Library**: Material-UI (MUI) 7.3.5
  - @mui/material
  - @mui/icons-material
- **Styling**: Emotion (@emotion/react, @emotion/styled)
- **Dev Tools**: ESLint, Vite React Plugin

## 📁 Project Structure

```
counter-app/
├── src/
│   ├── components/
│   │   └── Counter.tsx          # Main counter component
│   ├── assets/
│   │   └── video/
│   │       └── counterapp.mp4   # Demo video
│   ├── App.tsx                  # Root application component
│   ├── main.tsx                 # Application entry point
│   ├── App.css                  # Application styles
│   ├── index.css                # Global styles
├── public/                       # Static assets
├── vite.config.ts               # Vite configuration
├── tsconfig.json                # TypeScript configuration
├── package.json                 # Project dependencies
├── eslint.config.js             # ESLint configuration
└── index.html                   # HTML entry point
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager

### Installation

1. Navigate to the project directory:

```bash
cd counter-app
```

2. Install dependencies:

```bash
npm install
```

### Running the Development Server

Start the development server with hot module replacement:

```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or another port if 5173 is in use).

### Building for Production

Create an optimized production build:

```bash
npm run build
```

### Preview Production Build

Preview the production build locally:

```bash
npm run preview
```

### Linting

Check and validate your code with ESLint:

```bash
npm run lint
```

## 📝 Code Overview

### Counter Component (`src/components/Counter.tsx`)

The main component that manages the counter state and UI:

```tsx
const Counter = () => {
  const [count, setCount] = useState<number>(0);

  const handleIncrement = () => setCount((prev) => prev + 1);
  const handleDecrement = () => setCount((prev) => prev - 1);
  const handleReset = () => setCount(0);

  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      minHeight="100vh"
      bgcolor="#f4f6f8"
    >
      <Card sx={{ p: 1, width: 450, textAlign: "center", boxShadow: 3 }}>
        {/* Counter UI */}
      </Card>
    </Box>
  );
};
```

**Key Features:**

- Uses `useState` hook to manage counter state
- Three action handlers: increment, decrement, and reset
- Material-UI components for styling (Box, Card, Button, Typography)
- Responsive flexbox layout centered on the page

### App Component (`src/App.tsx`)

Root component that renders the Counter component:

```tsx
const App = () => {
  return (
    <div>
      <Counter />
    </div>
  );
};
```

### Entry Point (`src/main.tsx`)

Initializes React and renders the App component:

```tsx
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
```

## 🎬 Demo Video

Check out the counter application in action:

![Counter App Demo](src/assets/video/counterapp.mp4)

You can also play the video directly by opening `src/assets/video/counterapp.mp4`

## 📦 Dependencies

### Production Dependencies

- **react** - UI library
- **react-dom** - React DOM rendering
- **@mui/material** - Material Design components
- **@mui/icons-material** - Material Design icons
- **@emotion/react** - CSS-in-JS library
- **@emotion/styled** - Styled components for Emotion

### Development Dependencies

- **typescript** - Static type checking
- **vite** - Build tool and dev server
- **@vitejs/plugin-react** - React support for Vite
- **eslint** - Code linting
- **@types/react** - TypeScript types for React
- **@types/react-dom** - TypeScript types for React DOM

## 🎨 Styling

The application uses:

- **Material-UI (MUI)** for pre-built, accessible components
- **Emotion** for CSS-in-JS styling
- Custom styling through the `sx` prop on MUI components
- Global styles defined in `index.css` and `App.css`

## 🔧 Configuration Files

- **vite.config.ts**: Vite build configuration with React plugin
- **tsconfig.json**: TypeScript compiler options
- **eslint.config.js**: ESLint rules and configuration
- **package.json**: Project metadata and scripts

## 📄 License

This project is private. All rights reserved.

## 👤 Author

**bholasankarnanda**

---

**Version**: 0.0.0  
**Last Updated**: December 1, 2025

Enjoy using the Counter Application! 🎉
