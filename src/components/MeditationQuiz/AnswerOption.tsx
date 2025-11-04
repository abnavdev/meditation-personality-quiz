import React, { useMemo, useRef } from 'react';

interface Props {
  text: string;
  iconFile?: string; // filename inside /src/assets/icons
  isSelected: boolean;
  onSelect: () => void;
  hideIcon?: boolean;
}

export const AnswerOption: React.FC<Props> = ({ text, iconFile, isSelected, onSelect, hideIcon = false }) => {
  const fallback = useMemo(() => new URL('../../assets/icons/wavy.svg', import.meta.url).toString(), []);
  const iconSrc = useMemo(() => {
    try {
      if (!iconFile) return fallback;
      return new URL(`../../assets/icons/${iconFile}`, import.meta.url).toString();
    } catch {
      return fallback;
    }
  }, [iconFile, fallback]);

  const imgRef = useRef<HTMLImageElement>(null);

  const handleError = () => {
    if (imgRef.current) imgRef.current.src = fallback;
  };

  return (
    <label
      className={`mq-option ${isSelected ? 'mq-option--selected' : ''} ${hideIcon ? 'mq-option--no-icon' : ''}`}
      role="radio"
      aria-checked={isSelected}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect();
        }
      }}
    >
      <div className={`mq-option-content ${hideIcon ? 'mq-option-content--no-icon' : ''}`}>
        {!hideIcon && (
          <span className={`mq-option-icon-wrap ${isSelected ? 'mq-option-icon-wrap--selected' : ''}`} aria-hidden>
            <img ref={imgRef} src={iconSrc} onError={handleError} alt="" className="mq-option-icon" />
          </span>
        )}

        <div className="mq-option-label-row">
          <input
            type="radio"
            className="mq-option-input"
            name="mq-options"
            checked={isSelected}
            onChange={onSelect}
            aria-hidden="true"
          />
          <span className="mq-option-text">{text}</span>
        </div>
      </div>
    </label>
  );
};
