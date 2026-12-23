/**
 * LITTLE MOMENTS — CENTRALIZED FIVE-STAGE EXPERIENCE CONFIGURATION
 *
 * Keeps stage metadata, dynamic copy builders, balloon wishes,
 * and letter structure centralized and ready for Phase 3/4 backend customization.
 */

import { JOURNEY_STAGES } from './routes';

export const STAGE_KEYS = Object.freeze({
  WELCOME: 'welcome',
  BALLOON_CHALLENGE: 'balloon-challenge',
  FLOWER_SURPRISE: 'flower-surprise',
  BIRTHDAY_LETTER: 'birthday-letter',
  FINAL_GIFT: 'final-gift',
});

export const STAGE_SEQUENCE = JOURNEY_STAGES;

export const BALLOON_WISHES = Object.freeze([
  {
    id: 'wish-1',
    label: 'First balloon',
    colorHex: '#F7E4E5',
    strokeHex: '#C57E8E',
    ribbonHex: '#B06978',
    message: 'May your days be filled with happiness.',
  },
  {
    id: 'wish-2',
    label: 'Second balloon',
    colorHex: '#E9DCCB',
    strokeHex: '#A78E74',
    ribbonHex: '#866E65',
    message: 'May your dreams find their way to you.',
  },
  {
    id: 'wish-3',
    label: 'Third balloon',
    colorHex: '#EADEEB',
    strokeHex: '#9E7FA5',
    ribbonHex: '#7D6184',
    message: 'Keep smiling and shining.',
  },
  {
    id: 'wish-4',
    label: 'Fourth balloon',
    colorHex: '#DFEAE2',
    strokeHex: '#6F937C',
    ribbonHex: '#466953',
    message: 'You deserve all the beautiful things in life.',
  },
]);

export const WELCOME_LATER_RESPONSES = Object.freeze([
  'No rush at all — your balloons are floating patiently whenever you are ready.',
  'Take a cozy breath! A small bouquet and a handwritten letter are waiting ahead.',
  'Whenever you smile and feel ready, just tap "Yes, let\'s go!" to unwrap Chapter Two.',
]);

/**
 * Builds the prewritten birthday letter dynamically personalized with the recipient's name.
 * The letter content remains hidden from the creator during setup and is revealed in Stage 4.
 */
export function buildBirthdayLetterContent(recipientName) {
  const safeName = recipientName?.trim() || 'Someone Special';

  return {
    salutation: `Dear ${safeName},`,
    paragraphs: [
      'On your special day, I hope you receive endless happiness, beautiful memories and countless reasons to smile.',
      'May this new chapter of your life bring wonderful opportunities, unforgettable adventures and everything your heart wishes for.',
      'You deserve all the beautiful moments life has to offer.',
    ],
    closing: 'Happy Birthday!',
  };
}
