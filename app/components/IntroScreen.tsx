interface IntroScreenProps {
  onStart: () => void;
}

export default function IntroScreen({ onStart }: IntroScreenProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6 py-12 gap-8">
      <div className="text-center space-y-4">
        <h1
          className="text-5xl font-bold"
          style={{ color: 'var(--coffee-rich-brown)' }}
        >
          Discover Your Coffee Personality
        </h1>
        <p
          className="text-lg leading-7"
          style={{ color: 'var(--coffee-warm-tan)' }}
        >
          Answer a few simple questions to uncover your perfect coffee match and
          unlock personalized recommendations tailored just for you.
        </p>
      </div>

      <button
        onClick={onStart}
        className="px-8 py-4 text-lg font-semibold rounded-lg transition-colors duration-200 hover:opacity-90"
        style={{
          backgroundColor: 'var(--coffee-rich-brown)',
          color: 'var(--coffee-off-white)',
        }}
      >
        Start Quiz
      </button>

      <p
        className="text-sm"
        style={{ color: 'var(--coffee-warm-tan)' }}
      >
        Takes about 2 minutes
      </p>
    </div>
  );
}
