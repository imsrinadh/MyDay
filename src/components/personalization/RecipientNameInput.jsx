import { useId } from 'react';
import { AlertCircle } from 'lucide-react';
import { MAX_RECIPIENT_NAME_LENGTH } from '../../utils/validation';
import './RecipientNameInput.css';

export function RecipientNameInput({
  value,
  trimmedValue,
  error,
  onChange,
  onBlur,
}) {
  const inputId = useId();
  const hintId = useId();
  const errorId = useId();

  return (
    <section
      className="lm-step-card"
      aria-labelledby="recipient-name-heading"
    >
      <div className="lm-step-card__header">
        <span className="lm-step-card__numeral">02</span>
        <div>
          <h2 id="recipient-name-heading" className="lm-heading-section">
            And what should we call them?
          </h2>
          <p className="lm-step-card__hint">
            This name or nickname will greet them across every chapter of their surprise.
          </p>
        </div>
      </div>

      <div className="lm-name-field">
        <label htmlFor={inputId} className="lm-name-field__label">
          Recipient name or nickname
          <span className="lm-name-field__required" aria-hidden="true">
            *
          </span>
        </label>

        <input
          id={inputId}
          name="recipientName"
          type="text"
          required
          maxLength={MAX_RECIPIENT_NAME_LENGTH}
          autoComplete="off"
          value={value}
          placeholder="Enter their name or nickname..."
          aria-required="true"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${hintId} ${errorId}` : hintId}
          onChange={(event) => onChange(event.target.value)}
          onBlur={onBlur}
          className={`lm-name-field__input ${
            error ? 'lm-name-field__input--error' : ''
          }`.trim()}
        />

        <div className="lm-name-field__footer">
          <p id={hintId} className="lm-name-field__helper">
            Use their given name or an affectionate nickname.
          </p>
          <span className="lm-name-field__count" aria-live="polite">
            {trimmedValue.length}/{MAX_RECIPIENT_NAME_LENGTH}
          </span>
        </div>

        {error && (
          <div
            id={errorId}
            className="lm-inline-alert lm-inline-alert--error"
            role="alert"
          >
            <AlertCircle size={16} aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}
      </div>
    </section>
  );
}
