import { DetectedIntent, IntentType } from '../types';

// Keywords for intent detection
const WAKE_PHRASE = 'hey buddy';

const GUIDE_KEYWORDS = [
  'nearby',
  'place',
  'route',
  'find',
  'view',
  'viewpoint',
  'show',
  'where',
  'location',
  'park',
  'cafe',
  'spot',
];

const BUDDY_KEYWORDS = [
  'idea',
  'note',
  'remember',
  'write',
  'save',
  'brainstorm',
  'think',
  'plan',
  'challenge',
];

/**
 * Normalize transcript for processing
 */
const normalizeTranscript = (transcript: string): string => {
  return transcript.toLowerCase().trim();
};

/**
 * Check if transcript contains the wake phrase
 */
const containsWakePhrase = (transcript: string): boolean => {
  return transcript.includes(WAKE_PHRASE);
};

/**
 * Remove wake phrase from transcript
 */
const removeWakePhrase = (transcript: string): string => {
  return transcript.replace(WAKE_PHRASE, '').trim();
};

/**
 * Detect intent type based on keywords
 */
const detectIntentType = (transcript: string): IntentType => {
  const normalized = normalizeTranscript(transcript);

  // Check for Guide keywords
  const hasGuideKeyword = GUIDE_KEYWORDS.some(keyword =>
    normalized.includes(keyword)
  );

  // Check for Buddy keywords
  const hasBuddyKeyword = BUDDY_KEYWORDS.some(keyword =>
    normalized.includes(keyword)
  );

  // If both or neither, we need more context
  if (hasGuideKeyword && !hasBuddyKeyword) {
    return 'guide';
  }

  if (hasBuddyKeyword && !hasGuideKeyword) {
    return 'buddy';
  }

  // Default to unknown if ambiguous
  return 'unknown';
};

/**
 * Main intent detection function
 */
export const detectIntent = (transcript: string): DetectedIntent => {
  const normalized = normalizeTranscript(transcript);

  // Check if wake phrase is present
  if (!containsWakePhrase(normalized)) {
    return {
      type: 'unknown',
      originalTranscript: transcript,
      cleanedTranscript: normalized,
    };
  }

  // Remove wake phrase
  const cleaned = removeWakePhrase(normalized);

  // Detect intent type
  const intentType = detectIntentType(cleaned);

  return {
    type: intentType,
    originalTranscript: transcript,
    cleanedTranscript: cleaned,
  };
};

/**
 * Get demo sample commands for testing
 */
export const DEMO_COMMANDS = {
  guide: "Hey Buddy, find a nice viewpoint nearby.",
  buddy: "Hey Buddy, I have an idea for a monthly sunrise hiking challenge where participants do one hike per month and track their progress.",
  project: "Hey Buddy, I have an idea for my next project",
};
