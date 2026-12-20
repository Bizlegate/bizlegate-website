import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import { redirectToSavedLanguage } from "./lib/language.tsx";

redirectToSavedLanguage();

createRoot(document.getElementById("root")!).render(<App />);
