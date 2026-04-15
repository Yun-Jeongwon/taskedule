import { RouterProvider } from 'react-router';
import { router } from './routes';
import { LanguageProvider } from "./i18n";
import { AppStateProvider } from "./appState";

export default function App() {
  return (
    <LanguageProvider>
      <AppStateProvider>
        <RouterProvider router={router} />
      </AppStateProvider>
    </LanguageProvider>
  );
}
