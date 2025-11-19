import { BuddyIdea } from '../types';

/**
 * Fake LLM service for Buddy feature
 * Returns pre-scripted responses for demo purposes
 */
export const fakeBuddyResponse = (transcript: string): BuddyIdea => {
  const normalized = transcript.toLowerCase();

  // Special handling for "next project" idea
  if (normalized.includes('next project') || (normalized.includes('project') && normalized.includes('idea'))) {
    return {
      id: generateId(),
      title: 'Next Project Idea',
      bullets: [
        'Start by defining the core problem you want to solve',
        'Research existing solutions and identify gaps in the market',
        'Choose technology stack based on project requirements and your expertise',
        'Create a minimal viable product (MVP) to validate the concept',
        'Gather user feedback early and iterate based on real usage',
        'Plan for scalability and maintainability from the beginning',
      ],
      tags: ['project', 'planning', 'development', 'mvp', 'strategy'],
      createdAt: new Date().toISOString(),
    };
  }

  // Special handling for the demo sunrise hiking challenge phrase
  if (normalized.includes('sunrise') && normalized.includes('hiking')) {
    return {
      id: generateId(),
      title: 'Monthly Sunrise Hike Challenge',
      bullets: [
        'Participants complete one sunrise hike per month throughout the year',
        'Track key metrics: distance, elevation gain, time, and sunrise time',
        'Earn progressive badges: Bronze (3 months), Silver (6 months), Gold (12 months)',
        'Share sunrise photos and route maps with the community',
        'Build a personal sunrise hike journal with memories and reflections',
      ],
      tags: ['hiking', 'challenge', 'community', 'sunrise', 'wellness'],
      createdAt: new Date().toISOString(),
    };
  }

  // Special handling for running-related ideas
  if (normalized.includes('run') || normalized.includes('runner')) {
    return {
      id: generateId(),
      title: extractTitle(transcript, 'Running'),
      bullets: [
        `Core concept: ${extractFirstSentence(transcript)}`,
        'Could integrate with popular running apps for data tracking',
        'Consider adding social features for accountability and motivation',
        'Saved to your ideas for further development',
      ],
      tags: ['running', 'idea', 'fitness'],
      createdAt: new Date().toISOString(),
    };
  }

  // Special handling for cycling-related ideas
  if (normalized.includes('cycling') || normalized.includes('bike')) {
    return {
      id: generateId(),
      title: extractTitle(transcript, 'Cycling'),
      bullets: [
        `Core concept: ${extractFirstSentence(transcript)}`,
        'Could include route planning with elevation profiles',
        'Safety features: weather alerts and traffic warnings',
        'Saved to your ideas for further development',
      ],
      tags: ['cycling', 'idea', 'fitness'],
      createdAt: new Date().toISOString(),
    };
  }

  // Special handling for community/social features
  if (normalized.includes('community') || normalized.includes('social') || normalized.includes('friend')) {
    return {
      id: generateId(),
      title: extractTitle(transcript, 'Community Feature'),
      bullets: [
        `Core concept: ${extractFirstSentence(transcript)}`,
        'Build engagement through challenges and leaderboards',
        'Enable users to share achievements and encourage others',
        'Saved to your ideas for further development',
      ],
      tags: ['community', 'social', 'idea'],
      createdAt: new Date().toISOString(),
    };
  }

  // Generic fallback for all other ideas
  return {
    id: generateId(),
    title: extractTitle(transcript),
    bullets: [
      `Main idea: ${extractFirstSentence(transcript)}`,
      'This concept could be expanded into a full feature',
      'Consider user needs, technical feasibility, and engagement potential',
      'Saved to your ideas for further brainstorming',
    ],
    tags: ['idea'],
    createdAt: new Date().toISOString(),
  };
};

/**
 * Generate a unique ID for ideas
 */
const generateId = (): string => {
  return `idea-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

/**
 * Extract a title from the transcript
 */
const extractTitle = (transcript: string, prefix?: string): string => {
  const words = transcript.trim().split(/\s+/);
  const maxWords = 8;

  let title = words.slice(0, maxWords).join(' ');

  if (words.length > maxWords) {
    title += '...';
  }

  if (prefix) {
    return `${prefix}: ${title}`;
  }

  return `Idea: ${title}`;
};

/**
 * Extract first sentence or N words from transcript
 */
const extractFirstSentence = (transcript: string): string => {
  // Try to find first sentence
  const sentenceMatch = transcript.match(/^[^.!?]+[.!?]/);

  if (sentenceMatch) {
    return sentenceMatch[0].trim();
  }

  // Otherwise return first 20 words
  const words = transcript.trim().split(/\s+/);
  const maxWords = 20;

  let result = words.slice(0, maxWords).join(' ');

  if (words.length > maxWords) {
    result += '...';
  }

  return result;
};
