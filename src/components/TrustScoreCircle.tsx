import { useEffect, useState } from 'react';

interface TrustScoreCircleProps {
  score: number;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  animated?: boolean;
}

export default function TrustScoreCircle({ 
  score, 
  size = 'md', 
  showLabel = true,
  animated = true 
}: TrustScoreCircleProps) {
  const [displayScore, setDisplayScore] = useState(animated ? 0 : score);
  
  const sizes = {
    sm: { dimension: 80, stroke: 6, fontSize: 'text-lg' },
    md: { dimension: 160, stroke: 12, fontSize: 'text-4xl' },
    lg: { dimension: 240, stroke: 16, fontSize: 'text-6xl' }
  };
  
  const { dimension, stroke, fontSize } = sizes[size];
  const radius = (dimension - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (displayScore / 100) * circumference;
  
  const getColor = (score: number) => {
    if (score >= 80) return { main: '#10b981', bg: '#d1fae5' }; // yaşıl
    if (score >= 60) return { main: '#3b82f6', bg: '#dbeafe' }; // mavi
    if (score >= 40) return { main: '#f59e0b', bg: '#fef3c7' }; // narıncı
    return { main: '#ef4444', bg: '#fee2e2' }; // qırmızı
  };
  
  const getLabel = (score: number) => {
    if (score >= 80) return 'Əla';
    if (score >= 60) return 'Yaxşı';
    if (score >= 40) return 'Orta';
    return 'Aşağı';
  };
  
  const color = getColor(displayScore);

  useEffect(() => {
    if (!animated) return;
    
    let current = 0;
    const increment = score / 50;
    const timer = setInterval(() => {
      current += increment;
      if (current >= score) {
        setDisplayScore(score);
        clearInterval(timer);
      } else {
        setDisplayScore(Math.floor(current));
      }
    }, 20);
    
    return () => clearInterval(timer);
  }, [score, animated]);

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative" style={{ width: dimension, height: dimension }}>
        <svg width={dimension} height={dimension} className="transform -rotate-90">
          {/* Background circle */}
          <circle
            cx={dimension / 2}
            cy={dimension / 2}
            r={radius}
            fill="none"
            stroke={color.bg}
            strokeWidth={stroke}
          />
          {/* Progress circle */}
          <circle
            cx={dimension / 2}
            cy={dimension / 2}
            r={radius}
            fill="none"
            stroke={color.main}
            strokeWidth={stroke}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            className="transition-all duration-500"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`${fontSize} text-gray-900`}>{displayScore}</span>
          <span className="text-xs text-gray-500">/ 100</span>
        </div>
      </div>
      {showLabel && (
        <div className="text-center">
          <div className="px-3 py-1 rounded-full text-sm" style={{ backgroundColor: color.bg, color: color.main }}>
            {getLabel(displayScore)}
          </div>
        </div>
      )}
    </div>
  );
}
