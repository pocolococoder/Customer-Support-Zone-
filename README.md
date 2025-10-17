## 1. What is JSX, and why is it used?
**Answer:**  
JSX (JavaScript XML) is a syntax extension in React that allows us to write HTML-like code inside JavaScript. It makes UI code more readable and allows combining markup with logic in one place.

---

## 2. What is the difference between State and Props?
**Answer:**  
- **Props** are read-only data passed from parent to child components.  
- **State** is data managed within a component and can be updated using `setState` or `useState`.

---

## 3. What is the useState hook, and how does it work?
**Answer:**  
The `useState` hook allows functional components to have state. It returns an array with the current state value and a function to update it.

---

## 4. How can you share state between components in React?
**Answer:**  
State can be shared by **lifting it up** to a common parent component and passing it down to child components via props.

---

## 5. How is event handling done in React?
**Answer:**  
Event handling in React uses camelCase attributes like `onClick`, `onChange`, and `onSubmit`, where a function is passed as the event handler.
