import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { PersonalizationProvider } from './context/PersonalizationContext';
import { APP_ROUTES } from './contracts/routes';
import { PersonalizationPage } from './pages/PersonalizationPage';
import { CreatorPreviewPage } from './pages/CreatorPreviewPage';
import { BirthdayExperiencePage } from './pages/BirthdayExperiencePage';
import { RecipientRouteNoticePage } from './pages/RecipientRouteNoticePage';

/**
 * Shared route tree used by both BrowserRouter in production
 * and MemoryRouter in automated integration tests.
 */
export function AppRoutes() {
  return (
    <Routes>
      <Route path={APP_ROUTES.PERSONALIZE.path} element={<PersonalizationPage />} />
      <Route path={APP_ROUTES.CREATOR_PREVIEW.path} element={<CreatorPreviewPage />} />
      <Route path={APP_ROUTES.EXPERIENCE_PREVIEW.path} element={<BirthdayExperiencePage />} />
      <Route path={APP_ROUTES.RECIPIENT_JOURNEY.path} element={<RecipientRouteNoticePage />} />
      <Route path="*" element={<Navigate to={APP_ROUTES.PERSONALIZE.path} replace />} />
    </Routes>
  );
}

/**
 * Root application shell.
 * Preserves clear separation between public personalization, creator preview,
 * local five-stage experience preview, and future backend-backed recipient/owner routes.
 */
export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <PersonalizationProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </PersonalizationProvider>
    </MotionConfig>
  );
}

export default App;
