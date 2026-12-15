import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import { ToastContainer } from "react-toastify";
import ContextProvider from "@providers/ContextProvider";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error('Root element with id "root" was not found.');
}

window.addEventListener("load", () => {
  const preloader = document.getElementById("preloader");

  if (preloader) {
    preloader.style.display = "none";
  }
});

createRoot(rootElement).render(
  <StrictMode>
    <ContextProvider>
      <App />
    </ContextProvider>
    <ToastContainer />
  </StrictMode>,
);
