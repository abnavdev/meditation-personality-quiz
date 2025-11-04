import React from 'react';
import type { Question, PersonalityKey } from './questions.ts';
import { AnswerOption } from './AnswerOption.tsx';

interface Props {
  question: Question;
  index: number;
  total: number;
  selected?: PersonalityKey;
  onSelect: (type: PersonalityKey) => void;
}

const pad2 = (n: number) => (n < 9 ? `0${n}` : String(n));

export const QuestionCard: React.FC<Props> = ({ question, index, total, selected, onSelect }) => {
  return (
    <div className="mq-question-card" role="radiogroup" aria-labelledby={`mq-q-${question.id}`}> 
      <div className="mq-question-meta">
        <span className="mq-question-number">{pad2(index + 1)}/{pad2(total)}</span>
        <h2 id={`mq-q-${question.id}`} className="mq-question-text">{question.text}</h2>
      </div>
      <div className="mq-options-row">
        {question.options.map((opt, i) => (
          <div key={`${question.id}-${i}`} className="mq-option-container">
            <div 
              className="mq-option-icon-external"
              onClick={() => onSelect(opt.personalityType)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelect(opt.personalityType);
                }
              }}
            >
              <img 
                src={opt.icon ? new URL(`../../assets/icons/${opt.icon}`, import.meta.url).toString() : new URL('../../assets/icons/wavy.svg', import.meta.url).toString()} 
                alt="" 
                className="mq-option-icon-img"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = new URL('../../assets/icons/wavy.svg', import.meta.url).toString();
                }}
              />
            </div>
            <AnswerOption
              text={opt.text}
              isSelected={selected === opt.personalityType}
              onSelect={() => onSelect(opt.personalityType)}
              hideIcon={true}
            />
          </div>
        ))}
      </div>
    </div>
  );
};
