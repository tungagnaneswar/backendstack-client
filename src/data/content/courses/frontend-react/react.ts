import type { Course } from "../index";

export const introToReact: Course = {
  slug: "getting-started-with-react",
  title: "Getting Started with React",
  description: "Learn the fundamentals of React, Components, and JSX to build modern interactive user interfaces.",
  category: "React & Frontend",
  author: "Gnanadhan",
  date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
  readTime: "6 min read",
  keywords: ["React", "Frontend", "JSX", "Components"],
  sections: [
    {
      id: "what-is-react",
      title: "What is React?",
      content: `React is a declarative, efficient, and flexible JavaScript library for building user interfaces. Created by Facebook, it allows you to build complex UIs from small, isolated pieces of code called **components**.`
    },
    {
      id: "components",
      title: "Thinking in Components",
      content: `Everything in React is a component. A button is a component. A navigation bar is a component. A whole page is just a large component made of smaller ones.

\`\`\`jsx
function Welcome(props) {
  return <h1>Hello, {props.name}</h1>;
}

function App() {
  return (
    <div>
      <Welcome name="Alice" />
      <Welcome name="Bob" />
    </div>
  );
}
\`\`\``
    }
  ]
};

export const reactHooks: Course = {
  slug: "mastering-react-hooks",
  title: "Mastering React Hooks",
  description: "Understand useState, useEffect, and how to manage state in functional components.",
  category: "React & Frontend",
  author: "Gnanadhan",
  date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
  readTime: "8 min read",
  keywords: ["React", "Hooks", "useState", "useEffect"],
  sections: [
    {
      id: "usestate",
      title: "Managing State with useState",
      content: `State allows your components to remember things (like whether a modal is open or what the user typed in a form).

\`\`\`jsx
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>
        Click me
      </button>
    </div>
  );
}
\`\`\``
    },
    {
      id: "useeffect",
      title: "Side Effects with useEffect",
      content: `The \`useEffect\` Hook lets you perform side effects in function components, like fetching data from an API or manually changing the DOM.`
    }
  ]
};

export const reactLessons = [introToReact, reactHooks];
