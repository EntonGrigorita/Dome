import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Header from "./components/Header/Header";
import Page from "./pages/Page";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Header />
    <Page />
  </StrictMode>,
);
