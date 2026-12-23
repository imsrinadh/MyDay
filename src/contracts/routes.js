/**
 * LITTLE MOMENTS — APPLICATION ROUTE & STAGE CONTRACTS
 *
 * Establishes strict separation between public creator personalization,
 * creator handoff preview, recipient five-stage journey, and private owner admin.
 */

export const EXPERIENCE_ROLES = Object.freeze({
  PUBLIC_VISITOR: 'public_visitor',
  CREATOR: 'creator',
  RECIPIENT: 'recipient',
  PLATFORM_OWNER: 'platform_owner',
});

export const APP_ROUTES = Object.freeze({
  PERSONALIZE: {
    path: '/',
    role: EXPERIENCE_ROLES.PUBLIC_VISITOR,
    implementedInPhase: 1,
    description: 'Public landing and personalization experience.',
  },
  CREATOR_PREVIEW: {
    path: '/preview',
    role: EXPERIENCE_ROLES.CREATOR,
    implementedInPhase: 2,
    description: 'Creator review and submission flow prior to server persistence.',
  },
  EXPERIENCE_PREVIEW: {
    path: '/experience',
    role: EXPERIENCE_ROLES.CREATOR,
    implementedInPhase: 2,
    description: 'Interactive five-stage birthday experience previewed from creator local draft.',
  },
  RECIPIENT_JOURNEY: {
    path: '/m/:experienceId',
    role: EXPERIENCE_ROLES.RECIPIENT,
    implementedInPhase: 3,
    description: 'Unique personalized five-stage birthday journey loaded from backend by experience ID.',
  },
  OWNER_LOGIN: {
    path: '/owner/login',
    role: EXPERIENCE_ROLES.PLATFORM_OWNER,
    implementedInPhase: 4,
    description: 'Private owner authentication boundary.',
  },
  OWNER_DASHBOARD: {
    path: '/owner/dashboard',
    role: EXPERIENCE_ROLES.PLATFORM_OWNER,
    implementedInPhase: 4,
    description: 'Private owner dashboard for monitoring submissions and usage.',
  },
});

/**
 * Locked five-stage recipient journey contract (§10).
 * Preserved across all future phases.
 */
export const JOURNEY_STAGES = Object.freeze([
  {
    order: 1,
    key: 'welcome',
    title: 'Welcome',
    subtitle: 'A quiet ribbon unties to greet them by name.',
  },
  {
    order: 2,
    key: 'balloon-challenge',
    title: 'Balloon Challenge',
    subtitle: 'Playful floating wishes waiting to be popped.',
  },
  {
    order: 3,
    key: 'flower-surprise',
    title: 'Flower Surprise',
    subtitle: 'A blooming keepsake arranged around their portrait.',
  },
  {
    order: 4,
    key: 'birthday-letter',
    title: 'Birthday Letter',
    subtitle: 'An unhurried, heartfelt note written just for them.',
  },
  {
    order: 5,
    key: 'final-gift',
    title: 'Final Gift',
    subtitle: 'One last keepsake moment to remember.',
  },
]);
