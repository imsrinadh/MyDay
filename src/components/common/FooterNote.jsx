import { BotanicalDivider } from './BotanicalAccent';
import './FooterNote.css';

export function FooterNote() {
  return (
    <footer className="lm-footer">
      <div className="lm-container lm-footer__inner">
        <BotanicalDivider />
        <p className="lm-footer__copy">
          Little Moments keeps your draft inside this browser session while you compose.
          Permanent saving and private link sharing arrive in the next phase.
        </p>
      </div>
    </footer>
  );
}
