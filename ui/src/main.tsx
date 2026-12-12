import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <header data-tauri-drag-region style={{ height: 48, paddingLeft: 80 }} />
    <App />
  </StrictMode>,
);
