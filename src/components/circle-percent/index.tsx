import { useEffect, useState } from 'react';

const CirclePercent = () => {
  const percentage = 75;

  const size = 181;
  const strokeWidth = 6;
  const center = size / 2;
  const radius = center - strokeWidth / 2;
  const circumference = 2 * Math.PI * radius;

  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const timer = setTimeout(() => setProgress(percentage), 200);
    return () => clearTimeout(timer);
  }, [percentage]);

  const offset = circumference - (progress / 100) * circumference;
  return (
    <div
      className='absolute flex flex-col items-center justify-center'
      style={{ width: `${size}px`, height: `${size}px` }}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        role='img'
        aria-label={`${percentage}%`}
      >
        {/* Background circle */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          stroke='#ffffff30'
          strokeWidth={strokeWidth}
          fill='none'
        />

        <circle
          cx={center}
          cy={center}
          r={radius}
          stroke='white'
          strokeWidth={strokeWidth}
          fill='none'
          strokeLinecap='round'
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          transform={`rotate(-90 ${center} ${center})`}
          style={{
            transition: 'stroke-dashoffset 1s ease',
            filter: 'drop-shadow(0 0 6px #FC7400)',
          }}
        />
      </svg>

      <div className='absolute flex items-center justify-center gap-[0.4rem] text-center'>
        <p className='text-[1.8rem] opacity-80'>5/21</p>
        <p className='text-[2.5rem] font-semibold'>{percentage}%</p>
      </div>
    </div>
  );
};

export default CirclePercent;
