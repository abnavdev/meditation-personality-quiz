import type { PersonalityKey } from './questions';

export const calculatePersonality = (answers: PersonalityKey[]): PersonalityKey => {
  const scores: Record<PersonalityKey, number> = {
    quiet: 0,
    action: 0,
    imaginative: 0,
    social: 0,
  };
  for (const a of answers) {
    if (a && scores[a] !== undefined) scores[a] += 1;
  }
  let maxType: PersonalityKey = 'quiet';
  let maxScore = -1;
  (Object.keys(scores) as PersonalityKey[]).forEach((k) => {
    if (scores[k] >= maxScore) {
      maxScore = scores[k];
      maxType = k;
    }
  });
  return maxType;
};
