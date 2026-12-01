import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
// Fuentes autoalojadas (sin llamadas a Google Fonts)
import "@fontsource-variable/fraunces/full.css";
import "@fontsource-variable/fraunces/full-italic.css";
import "@fontsource-variable/karla";
import "@fontsource/caveat/500.css";
import "@fontsource/caveat/700.css";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
