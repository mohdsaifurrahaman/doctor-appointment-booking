import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import AppContextProvider from "./context/AppContext.jsx";
import { LanguageProvider } from "./context/LanguageContext"; // Import LanguageProvider
import "./i18n"; // Import i18n configuration

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <LanguageProvider>
        <AppContextProvider>
          <App />
        </AppContextProvider>
      </LanguageProvider>
    </BrowserRouter>
  </StrictMode>
);
