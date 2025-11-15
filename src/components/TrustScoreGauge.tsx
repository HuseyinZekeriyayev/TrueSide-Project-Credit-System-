interface TrustScoreGaugeProps {
  score: number;
}

export function TrustScoreGauge({ score }: TrustScoreGaugeProps) {
  const radius = 80;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  const getScoreColor = (score: number) => {
    if (score >= 75) return '#10b981'; // green
    if (score >= 50) return '#f59e0b'; // orange
    if (score >= 30) return '#ef4444'; // red
    return '#9ca3af'; // gray
  };

  const getScoreLabel = (score: number) => {
    if (score >= 75) return 'Əla';
    if (score >= 50) return 'Yaxşı';
    if (score >= 30) return 'Orta';
    return 'Zəif';
  };

  return (
    <div className="flex flex-col items-center justify-center">
      <div className="relative">
        <svg width="200" height="200" className="transform -rotate-90">
          {/* Background circle */}
          <circle
            cx="100"
            cy="100"
            r={radius}
            stroke="#e5e7eb"
            strokeWidth="16"
            fill="none"
          />
          {/* Progress circle */}
          <circle
            cx="100"
            cy="100"
            r={radius}
            stroke={getScoreColor(score)}
            strokeWidth="16"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            className="transition-all duration-1000 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="text-4xl font-bold" style={{ color: getScoreColor(score) }}>
            {score}
          </div>
          <div className="text-sm text-gray-600">/ 100</div>
        </div>
      </div>
      <div className="mt-4 text-center">
        <div className="text-lg font-semibold" style={{ color: getScoreColor(score) }}>
          {getScoreLabel(score)}
        </div>
        <div className="text-xs text-gray-600">Etibar Səviyyəsi</div>
      </div>
    </div>
  );
}
