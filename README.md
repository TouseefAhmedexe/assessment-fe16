# FE16 - React Refs, DOM Access, and Controlled vs. Uncontrolled Components.

## Task

This project is part of the Bloomrix Software Engineering internship — React JS track.

The task was to build an application that demonstrates practical use of React refs and covers the following concepts:

- Introduction to refs and useRef
- Accessing DOM elements
- Managing focus
- Controlled and uncontrolled inputs
- Storing mutable values with useRef
- Difference between useState and useRef
- Refs and component re-rendering
- Forwarding refs with forwardRef
- Scroll management using refs
- DOM measurements using getBoundingClientRect
- Media control using refs
- Reusable components that support refs

## Technology Used

- **React 19** — UI library
- **Vite 8** — build tool and dev server
- **JavaScript (ES6+)** — language
- **CSS** — styling (no external CSS framework)

## Project Structure

```
assessment-fe16/
├── public/
├── src/
│   ├── components/
│   │   ├── ControlledInput.jsx      # Controlled input using useState
│   │   ├── UncontrolledInput.jsx    # Uncontrolled input using useRef
│   │   ├── MultiFieldForm.jsx       # Multi-field form with auto-focus on first invalid field
│   │   ├── SearchInput.jsx          # Search input with automatic focus on mount
│   │   ├── ScrollToSection.jsx      # Scroll to section using scrollIntoView
│   │   ├── DimensionTracker.jsx     # Track DOM element dimensions using ResizeObserver
│   │   ├── VideoControl.jsx         # Video play/pause/mute/restart using ref
│   │   ├── MutableRef.jsx           # Mutable value stored in ref without re-rendering
│   │   ├── LabeledInput.jsx         # Reusable input component built with forwardRef
│   │   └── ForwardRefDemo.jsx       # Demo showing forwarded refs in action
│   ├── App.jsx                      # Root component with sidebar navigation
│   ├── main.jsx                     # App entry point
│   └── index.css                    # Global styles
├── index.html
├── package.json
└── vite.config.js
```

## How to Run

**1. Install dependencies**

```bash
npm install
```

**2. Start the development server**

```bash
npm run dev
```

**3. Open in browser**

```
http://localhost:5173
```

**4. Build for production**

```bash
npm run build
```

## Demos

| Demo | Concept |
|---|---|
| Controlled Input | useState drives the input value |
| Uncontrolled Input | DOM holds the value, ref reads it on demand |
| Multi-Field Form | Auto-focuses the first invalid field on submit |
| Search Input | useEffect auto-focuses the input on mount |
| Scroll to Section | scrollIntoView with smooth behavior via refs |
| DOM Dimensions | getBoundingClientRect and ResizeObserver via ref |
| Video Control | play, pause, mute, restart via HTMLMediaElement ref |
| Mutable Ref | useRef stores values without triggering re-renders |
| Forward Ref | forwardRef passes ref through a component to its DOM node |
