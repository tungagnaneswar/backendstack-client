export const questions: Record<string, { q: string; a: string; example: string }[]> = {
  react: [
    {
      q: "Explain Virtual DOM in React.",
      a: "The Virtual DOM is a lightweight copy of the actual DOM in memory. React uses it to improve performance by doing a 'diffing' process between the updated Virtual DOM and a pre-update version. Only the changed elements are then updated in the real browser DOM, which is much faster than re-rendering everything.",
      example: "Real World Example: Imagine a large data table with 1000 rows. If one cell's data changes, updating the real DOM might require re-rendering the whole table. With Virtual DOM, React computes that only that specific cell changed (the diff) and updates just that single <td> element in the browser, making the UI feel snappy."
    },
    {
      q: "What are React Hooks?",
      a: "Hooks are functions that let you 'hook into' React state and lifecycle features from function components. They allow you to use state and other React features without writing a class.",
      example: "Real World Example: Instead of writing a bulky class component with 'componentDidMount' to fetch user data, you can use a simple function component with 'useEffect' to fetch the data when the component loads, keeping the code clean and easy to read."
    }
  ],
  node: [
    {
      q: "What is the Event Loop in Node.js?",
      a: "The event loop is what allows Node.js to perform non-blocking I/O operations — despite the fact that JavaScript is single-threaded — by offloading operations to the system kernel whenever possible.",
      example: "Real World Example: If Node.js is handling 100 simultaneous requests to read a file from the disk, it doesn't wait for each file read to finish before starting the next. It tells the OS to read the files, continues handling other requests, and when the OS finishes reading a file, a callback is placed in the event queue to process the result."
    }
  ],
  java: [
    {
      q: "What is Polymorphism in Java?",
      a: "Polymorphism is the ability of an object to take on many forms. In Java, this typically occurs when a parent class reference is used to refer to a child class object. It allows methods to do different things based on the object that it is acting upon.",
      example: "Real World Example: A 'PaymentGateway' interface has a 'processPayment()' method. You can have classes like 'PayPalGateway' and 'StripeGateway' that implement it. The checkout code just calls 'gateway.processPayment()' without knowing the specific gateway type, and the correct logic executes."
    }
  ],
  js: [
    {
      q: "Explain Closures in JavaScript.",
      a: "A closure is the combination of a function bundled together (enclosed) with references to its surrounding state (the lexical environment). In other words, a closure gives you access to an outer function's scope from an inner function.",
      example: "Real World Example: You can use closures to create private variables. If you have a 'createCounter()' function that defines a 'count' variable and returns an inner function that increments it, the inner function retains access to 'count', but code outside 'createCounter' cannot directly modify 'count'."
    }
  ]
};
