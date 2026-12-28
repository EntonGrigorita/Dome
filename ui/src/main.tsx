import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Header from "./components/Header/Header";
import Page from "./pages/Page";
import "@fontsource-variable/inter";
import "@fontsource-variable/manrope";
import "./style.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Header />
    <Page />
  </StrictMode>,
);
