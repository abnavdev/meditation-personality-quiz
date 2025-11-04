import React from 'react';

interface Props {
  canGoBack: boolean;
  canGoNext: boolean;
  isLast: boolean;
  onBack: () => void;
  onNext: () => void;
  onSubmit: () => void;
}

export const QuizNavigation: React.FC<Props> = ({ canGoBack, canGoNext, isLast, onBack, onNext, onSubmit }) => {
  return (
    <div className="mq-navigation">
      <button
        type="button"
        className="mq-nav-button"
        onClick={onBack}
        disabled={!canGoBack}
        aria-disabled={!canGoBack}
        aria-label="Back"
      >
        ↑
      </button>
      {!isLast ? (
        <button
          type="button"
          className="mq-nav-button mq-nav-button--primary"
          onClick={onNext}
          disabled={!canGoNext}
          aria-disabled={!canGoNext}
          aria-label="Next"
        >
          ↓
        </button>
      ) : (
        <button
          type="button"
          className="mq-nav-button mq-nav-button--primary"
          onClick={onSubmit}
          disabled={!canGoNext}
          aria-disabled={!canGoNext}
        >
          Submit
        </button>
      )}
    </div>
  );
};
