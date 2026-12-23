import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Lock } from 'lucide-react';
import { APP_ROUTES } from '../contracts/routes';
import { BrandHeader } from '../components/common/BrandHeader';
import { FooterNote } from '../components/common/FooterNote';
import { EditorialButton } from '../components/common/EditorialButton';
import './CreatorPreviewPage.css';

/**
 * Honest boundary for /m/:experienceId (§8):
 * Recipient URLs will load persisted experiences from FastAPI + PostgreSQL in Phase 3/4,
 * never from the creator's local browser session.
 */
export function RecipientRouteNoticePage() {
  const navigate = useNavigate();

  return (
    <div className="lm-app-shell">
      <BrandHeader chapterLabel="Recipient Link · Pending Backend" />
      <main className="lm-container lm-creator-preview-main">
        <section className="lm-missing-draft" aria-labelledby="recipient-pending-heading">
          <Lock size={26} color="var(--color-accent)" aria-hidden="true" />
          <h1 id="recipient-pending-heading" className="lm-heading-display lm-missing-draft__title">
            Shared birthday links arrive with backend persistence
          </h1>
          <p className="lm-missing-draft__copy">
            Unique recipient URLs will load securely from the server in a later phase.
            To test the five-stage birthday experience now, use the Creator Preview flow.
          </p>
          <EditorialButton
            variant="primary"
            size="lg"
            onClick={() => navigate(APP_ROUTES.PERSONALIZE.path)}
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Create a Local Preview</span>
          </EditorialButton>
        </section>
      </main>
      <FooterNote />
    </div>
  );
}
