import React from "react";
import { createRoot } from "react-dom/client";
import "katex/dist/katex.min.css";
import App from "./App.jsx";
import "./styles.css";
import "./styles/admin.css";
createRoot(document.getElementById("root")).render(<React.StrictMode><App /></React.StrictMode>);
