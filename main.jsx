
import React from "react";
import { createRoot } from "react-dom/client";

import "./App.css"; // <-- global app styles FIRST
import "./index.css"; // <-- Tailwind utilities LAST (so they can override global rules)

import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
