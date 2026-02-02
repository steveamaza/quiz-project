import Image from 'next/image';
import { PersonalityProfile, PersonalityScores, PersonalityType } from '@/lib/types';
import { getSortedPersonalities } from '@/lib/scoring';
import { PERSONALITY_PROFILES } from '@/lib/quizData';

interface ResultsScreenProps {
  scores: PersonalityScores;
  primaryType: PersonalityType;
  onTryAgain: () => void;
}

export default function ResultsScreen({
  scores,
  primaryType,
  onTryAgain,
}: ResultsScreenProps) {
  const primaryProfile = PERSONALITY_PROFILES[primaryType];
  const sortedPersonalities = getSortedPersonalities(scores);

  return (
    <div className="flex flex-col min-h-screen px-6 py-12">
      <div className="flex-1 flex flex-col max-w-2xl mx-auto w-full justify-center gap-8">
        {/* Coffee Image */}
        <div className="w-full rounded-lg overflow-hidden shadow-lg">
          <Image
            src={primaryProfile.image}
            alt={primaryProfile.name}
            width={600}
            height={400}
            className="w-full h-auto object-cover"
            priority
          />
        </div>

        {/* Primary Recommendation */}
        <div className="text-center space-y-4">
          <h2
            className="text-4xl font-bold"
            style={{ color: 'var(--coffee-rich-brown)' }}
          >
            Your Coffee Match
          </h2>

          <div
            className="p-6 rounded-lg"
            style={{ backgroundColor: 'var(--coffee-light-cream)' }}
          >
            <p
              className="text-2xl font-bold mb-2"
              style={{ color: 'var(--coffee-rich-brown)' }}
            >
              {primaryProfile.name}
            </p>
            <p
              className="text-lg mb-4"
              style={{ color: 'var(--coffee-warm-tan)' }}
            >
              {primaryProfile.tagline}
            </p>
            <p
              className="text-xl font-semibold"
              style={{ color: 'var(--coffee-deep-brown)' }}
            >
              Try: {primaryProfile.coffee}
            </p>
          </div>
        </div>

        {/* Personality Breakdown */}
        <div
          className="p-6 rounded-lg space-y-3"
          style={{ backgroundColor: 'var(--coffee-off-white)' }}
        >
          <p
            className="text-sm font-semibold uppercase tracking-wide mb-4"
            style={{ color: 'var(--coffee-rich-brown)' }}
          >
            Your Personality Breakdown
          </p>
          {sortedPersonalities.map(([type, percentage]) => {
            const profile = PERSONALITY_PROFILES[type];
            return (
              <div key={type} className="flex justify-between items-center">
                <span style={{ color: 'var(--coffee-deep-brown)' }}>
                  {profile.name}
                </span>
                <div className="flex items-center gap-3 flex-1 ml-4">
                  <div
                    className="flex-1 h-2 rounded-full overflow-hidden"
                    style={{ backgroundColor: 'var(--coffee-light-cream)' }}
                  >
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${percentage}%`,
                        backgroundColor: 'var(--coffee-warm-tan)',
                      }}
                    />
                  </div>
                  <span
                    className="text-sm font-semibold w-10 text-right"
                    style={{ color: 'var(--coffee-warm-tan)' }}
                  >
                    {percentage}%
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Try Again Button */}
        <button
          onClick={onTryAgain}
          className="w-full px-8 py-4 text-lg font-semibold rounded-lg transition-colors duration-200 hover:opacity-90"
          style={{
            backgroundColor: 'var(--coffee-rich-brown)',
            color: 'var(--coffee-off-white)',
          }}
        >
          Try Again
        </button>
      </div>
    </div>
  );
}
