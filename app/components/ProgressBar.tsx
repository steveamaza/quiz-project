interface ProgressBarProps {
  current: number;
  total: number;
}

export default function ProgressBar({ current, total }: ProgressBarProps) {
  const percentage = (current / total) * 100;

  return (
    <div className="w-full space-y-3">
      <div className="flex justify-between items-center">
        <p
          className="text-sm font-medium"
          style={{ color: 'var(--coffee-rich-brown)' }}
        >
          Question {current} of {total}
        </p>
        <p
          className="text-sm"
          style={{ color: 'var(--coffee-warm-tan)' }}
        >
          {percentage.toFixed(0)}%
        </p>
      </div>
      <div
        className="w-full h-2 rounded-full overflow-hidden"
        style={{ backgroundColor: 'var(--coffee-light-cream)' }}
      >
        <div
          className="h-full rounded-full transition-all duration-300"
          style={{
            width: `${percentage}%`,
            backgroundColor: 'var(--coffee-warm-tan)',
          }}
        />
      </div>
    </div>
  );
}
