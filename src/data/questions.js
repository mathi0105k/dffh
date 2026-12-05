export const questions = [
  {
    id: 1,
    text: "Which hook stores component state?",
    options: ["useRef", "useState", "useMemo", "useId"],
    answer: 1,
  },
  {
    id: 2,
    text: "Which hook runs side effects like timers or data fetching after render?",
    options: ["useEffect", "useContext", "useCallback", "useReducer"],
    answer: 0,
  },
  {
    id: 3,
    text: "Why should you return a cleanup function from useEffect when using setInterval?",
    options: [
      "To speed up the browser",
      "To clear the interval and prevent memory leaks",
      "To convert JSX into HTML",
      "To save state in localStorage",
    ],
    answer: 1,
  },
  {
    id: 4,
    text: "What prop is required when rendering a list of elements with map() in React?",
    options: ["id", "index", "key", "name"],
    answer: 2,
  },
  {
    id: 5,
    text: "How are props passed from a parent component to a child component?",
    options: [
      "As attributes in JSX",
      "Through localStorage",
      "Using CSS classes",
      "Via window.history",
    ],
    answer: 0,
  },
  {
    id: 6,
    text: "Which JavaScript method creates a new array by transforming every element?",
    options: ["forEach()", "filter()", "map()", "reduce()"],
    answer: 2,
  },
  {
    id: 7,
    text: "What does conditional rendering in React mean?",
    options: [
      "Styling elements only on hover",
      "Showing different UI based on state or props",
      "Running Vite in production mode",
      "Reloading the page on button click",
    ],
    answer: 1,
  },
  {
    id: 8,
    text: "Which hook is best for managing complex state transitions with actions?",
    options: ["useReducer", "useRef", "useId", "useDebugValue"],
    answer: 0,
  },
  {
    id: 9,
    text: "In React, what happens when a component's state updates?",
    options: [
      "The entire browser tab refreshes",
      "The component re-renders with the new state",
      "All localStorage data is cleared",
      "The CSS file is re-downloaded",
    ],
    answer: 1,
  },
  {
    id: 10,
    text: "Which command creates a production build in a Vite React project?",
    options: ["npm run dev", "npm test", "npm run build", "npm init"],
    answer: 2,
  },
];
