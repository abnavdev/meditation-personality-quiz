import React from 'react';

interface Props {
  currentIndex: number;
  total: number;
  progress: number; // 0-100
}

export const ProgressBar: React.FC<Props> = ({ currentIndex, total, progress }) => {
  return (
    <div className="mq-progress" aria-label={`Progress: ${currentIndex + 1} of ${total}`}>
      <div className="mq-progress-track">
        <div className="mq-progress-fill" style={{ width: `${Math.min(100, Math.max(0, progress))}%` }} />
      </div>
    </div>
  );
};
