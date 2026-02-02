import { Question } from '@/lib/types';
import ProgressBar from './ProgressBar';

interface QuestionScreenProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  onAnswer: (personalityType: string) => void;
}

export default function QuestionScreen({
  question,
  questionNumber,
  totalQuestions,
  onAnswer,
}: QuestionScreenProps) {
  return (
    <div className="flex flex-col min-h-screen px-6 py-12">
      <div className="flex-1 flex flex-col max-w-2xl mx-auto w-full">
        <div className="mb-8">
          <ProgressBar current={questionNumber} total={totalQuestions} />
        </div>

        <div className="flex-1 flex flex-col justify-center gap-8">
          <h2
            className="text-4xl font-bold text-center"
            style={{ color: 'var(--coffee-rich-brown)' }}
          >
            {question.text}
          </h2>

          <div className="space-y-4">
            {question.answers.map((answer, index) => (
              <button
                key={index}
                onClick={() => onAnswer(answer.personality)}
                className="w-full p-6 text-left rounded-lg transition-all duration-200 hover:shadow-lg"
                style={{
                  backgroundColor: 'var(--coffee-off-white)',
                  border: `2px solid var(--coffee-soft-beige)`,
                  color: 'var(--coffee-deep-brown)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'var(--coffee-light-cream)';
                  e.currentTarget.style.borderColor = 'var(--coffee-warm-tan)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'var(--coffee-off-white)';
                  e.currentTarget.style.borderColor = 'var(--coffee-soft-beige)';
                }}
              >
                <span className="text-lg font-medium">{answer.text}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
