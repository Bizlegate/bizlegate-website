import { BrowserRouter } from "react-router-dom";
import { LanguageProvider } from "./lib/language.tsx";
import { DefaultProviders } from "./components/providers/default.tsx";
import AppRoutes from "./routes.tsx";

export default function App() {
  return (
    <DefaultProviders>
      <BrowserRouter>
        <LanguageProvider>
          <AppRoutes />
        </LanguageProvider>
      </BrowserRouter>
    </DefaultProviders>
  );
}
