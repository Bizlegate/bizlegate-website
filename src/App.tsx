import { BrowserRouter } from "react-router-dom";
import { LanguageProvider } from "./lib/language.tsx";
import { DefaultProviders } from "./components/providers/default.tsx";
import AppRoutes from "./routes.tsx";

export default function App() {
  return (
    <LanguageProvider>
      <DefaultProviders>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </DefaultProviders>
    </LanguageProvider>
  );
}
