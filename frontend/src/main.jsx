import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
// import App from "./App.jsx";
import AppTodo from "./AppTodo.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AppTodo />
  </StrictMode>
);
