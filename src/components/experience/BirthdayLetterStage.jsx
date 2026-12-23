import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, MailOpen } from 'lucide-react';
import { buildBirthdayLetterContent } from '../../contracts/stagesConfig';
import { useAudio } from '../../context/AudioContext';
import { EditorialButton } from '../common/EditorialButton';
import {
  BotanicalDivider,
  FloralSprigIllustration,
} from '../common/BotanicalAccent';
import {
  STORYBOOK_EASE,
  FloatingDecorCluster,
} from '../common/StorybookMotion';
import { HeirloomEnvelopeSvg } from '../illustrations/StationeryArt';
import { BotanicalCornerGarland } from '../illustrations/StorybookScenery';
import { PhotoMemoriesGallery } from './PhotoMemoriesGallery';
import './BirthdayLetterStage.css';

export function BirthdayLetterStage({
  recipientName,
  photoMemories,
  animatedSurprises = true,
  onContinue,
}) {
  const shouldReduceMotion = useReducedMotion();
  const { playSound } = useAudio();
  const [isOpened, setIsOpened] = useState(false);

  const immediate = shouldReduceMotion || !animatedSurprises;
  const letter = buildBirthdayLetterContent(recipientName);
  const validMemories = Array.isArray(photoMemories)
    ? photoMemories.filter((item) => Boolean(item && item.url))
    : [];

  const handleOpenLetter = () => {
    playSound('envelopeOpen');
    setIsOpened(true);
  };

  return (
    <section className="lm-letter" aria-labelledby="letter-stage-heading">
      <div className="lm-letter__desk">
        <div className="lm-letter__garland-left" aria-hidden="true">
          <BotanicalCornerGarland side="left" />
        </div>
        <div className="lm-letter__garland-right" aria-hidden="true">
          <BotanicalCornerGarland side="right" />
        </div>

        <FloatingDecorCluster animatedSurprises={animatedSurprises} />

        <p className="lm-eyebrow lm-letter__eyebrow">
          <MailOpen size={14} aria-hidden="true" />
          <span>Chapter Four · Birthday Letter</span>
        </p>

        <h1 id="letter-stage-heading" className="lm-heading-display lm-letter__title">
          A Little Letter From the Heart
        </h1>

        {!isOpened ? (
          <motion.div
            className="lm-letter__sealed"
            initial={immediate ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: STORYBOOK_EASE }}
          >
            <motion.div
              className="lm-letter__envelope-wrap"
              whileHover={shouldReduceMotion ? undefined : { y: -6, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 220, damping: 18 }}
            >
              <HeirloomEnvelopeSvg allowBreathe={!immediate} isOpening={false} size={388} />
            </motion.div>

            <p className="lm-handwritten lm-letter__addressed">
              For {recipientName}
            </p>

            <EditorialButton variant="primary" size="lg" onClick={handleOpenLetter}>
              <MailOpen size={17} aria-hidden="true" />
              <span>Open Letter</span>
            </EditorialButton>
          </motion.div>
        ) : (
          <div className="lm-letter__opened-scene">
            <motion.div
              className="lm-letter__opened-envelope-crest"
              aria-hidden="true"
              initial={immediate ? false : { opacity: 0, y: 14, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.36, ease: STORYBOOK_EASE }}
            >
              <HeirloomEnvelopeSvg allowBreathe={false} isOpening size={268} />
            </motion.div>

            <motion.article
              className="lm-letter__stationery"
              initial={immediate ? false : { opacity: 0, y: 40, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.62, ease: STORYBOOK_EASE }}
              aria-label={`Birthday letter for ${recipientName}`}
            >
              <div className="lm-letter__stationery-ornament" aria-hidden="true">
                <FloralSprigIllustration size={46} />
              </div>

              <motion.p
                className="lm-handwritten lm-letter__salutation"
                initial={immediate ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: immediate ? 0 : 0.14 }}
              >
                {letter.salutation}
              </motion.p>

              <div className="lm-letter__paragraphs">
                {letter.paragraphs.map((paragraph, index) => (
                  <motion.p
                    key={index}
                    className="lm-letter__paragraph"
                    initial={immediate ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.45,
                      delay: immediate ? 0 : 0.24 + index * 0.12,
                      ease: STORYBOOK_EASE,
                    }}
                  >
                    {paragraph}
                  </motion.p>
                ))}
              </div>

              <motion.p
                className="lm-handwritten lm-letter__closing"
                initial={immediate ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.45,
                  delay: immediate ? 0 : 0.24 + letter.paragraphs.length * 0.12,
                }}
              >
                {letter.closing}
              </motion.p>
            </motion.article>

            {validMemories.length > 0 && (
              <motion.div
                className="lm-letter__memories-wrap"
                initial={immediate ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: immediate ? 0 : 0.35, ease: STORYBOOK_EASE }}
              >
                <BotanicalDivider className="lm-letter__divider" />
                <PhotoMemoriesGallery
                  memories={validMemories}
                  recipientName={recipientName}
                />
              </motion.div>
            )}

            <div className="lm-letter__actions">
              <EditorialButton variant="primary" size="lg" onClick={onContinue}>
                <span>Continue</span>
                <ArrowRight size={17} aria-hidden="true" />
              </EditorialButton>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
