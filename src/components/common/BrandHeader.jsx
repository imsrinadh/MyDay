import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Home } from 'lucide-react';
import { APP_ROUTES } from '../../contracts/routes';
import { DelicateHeartIllustration } from './BotanicalAccent';
import { EditorialButton } from './EditorialButton';
import './BrandHeader.css';

export function BrandHeader({ chapterLabel = 'Chapter I · Personalize' }) {
  const location = useLocation();
  const navigate = useNavigate();
  const isHomePage = location.pathname === APP_ROUTES.PERSONALIZE.path;

  return (
    <header className="lm-header">
      <div className="lm-container lm-header__inner">
        <Link
          to={APP_ROUTES.PERSONALIZE.path}
          className="lm-brand"
          aria-label="Little Moments home"
        >
          <span className="lm-brand__emblem">
            <DelicateHeartIllustration size={18} />
          </span>
          <span className="lm-brand__text">
            <span className="lm-brand__name">Little Moments</span>
            <span className="lm-brand__tagline">Birthday Keepsake Studio</span>
          </span>
        </Link>

        <div className="lm-header__actions">
          <div className="lm-header__meta" aria-label="Experience status">
            <span className="lm-header__chapter">{chapterLabel}</span>
          </div>

          {!isHomePage && (
            <EditorialButton
              variant="secondary"
              onClick={() => navigate(APP_ROUTES.PERSONALIZE.path)}
              aria-label="Go to Home page"
              className="lm-header__home-btn"
            >
              <Home size={15} aria-hidden="true" />
              <span>Home</span>
            </EditorialButton>
          )}
        </div>
      </div>
    </header>
  );
}
