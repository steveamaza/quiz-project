import { PersonalityType, PersonalityScores, QuizResults } from './types';

export function calculateScores(
  answers: Record<number, PersonalityType>
): QuizResults {
  const scores: PersonalityScores = {
    'bold-adventurer': 0,
    'sweet-enthusiast': 0,
    'zen-minimalist': 0,
    'artisan-snob': 0,
  };

  // Count how many times each personality was selected
  Object.values(answers).forEach((personality) => {
    scores[personality]++;
  });

  // Convert to percentages
  const total = Object.values(scores).reduce((sum, count) => sum + count, 0);
  const percentages: PersonalityScores = {
    'bold-adventurer': total > 0 ? Math.round((scores['bold-adventurer'] / total) * 100) : 0,
    'sweet-enthusiast': total > 0 ? Math.round((scores['sweet-enthusiast'] / total) * 100) : 0,
    'zen-minimalist': total > 0 ? Math.round((scores['zen-minimalist'] / total) * 100) : 0,
    'artisan-snob': total > 0 ? Math.round((scores['artisan-snob'] / total) * 100) : 0,
  };

  // Find primary type (highest percentage, with tiebreaker)
  const primaryType = (Object.entries(percentages).sort(([, a], [, b]) => b - a)[0][0] as PersonalityType);

  return {
    scores: percentages,
    primaryType,
  };
}

export function getSortedPersonalities(
  scores: PersonalityScores
): Array<[PersonalityType, number]> {
  return Object.entries(scores)
    .sort(([, a], [, b]) => b - a)
    .map(([type, percentage]) => [type as PersonalityType, percentage]);
}
