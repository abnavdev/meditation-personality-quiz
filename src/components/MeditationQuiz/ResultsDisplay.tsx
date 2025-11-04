import React, { useState } from 'react';
import type { PersonalityKey } from './questions.ts';
import { personalityResults } from './questions.ts';

interface Props {
  personality: PersonalityKey;
  description: string;
  scores: Record<PersonalityKey, number>;
  onRestart: () => void;
}

const getPersonalityImage = (personality: PersonalityKey): string => {
  const images: Record<PersonalityKey, string> = {
    quiet: 'https://res.cloudinary.com/dsilwpucr/image/upload/v1762252894/quiet_d59js1.png',
    action: 'https://res.cloudinary.com/dsilwpucr/image/upload/v1762252894/action_zh0hze.png',
    imaginative: 'https://res.cloudinary.com/dsilwpucr/image/upload/v1762252894/imagine_xtihgq.jpg',
    social: 'https://res.cloudinary.com/dsilwpucr/image/upload/v1762252894/social_imnand.png',
  };
  return images[personality];
};

export const ResultsDisplay: React.FC<Props> = ({ personality, onRestart }) => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      // Here you would typically send the email to your backend
      console.log('Email submitted:', email, 'Personality:', personality);
      setSubmitted(true);
    }
  };

  const result = personalityResults[personality];

  return (
    <div className="mq-results" role="region" aria-live="polite">
      {!submitted ? (
        <div className="mq-email-section">
          <h2 className="mq-email-title">You've reached the end! Share where can we send your meditation personality result?</h2>
          <form onSubmit={handleSubmit} className="mq-email-form">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className="mq-email-input"
              required
              aria-label="Email address"
            />
            <button type="submit" className="mq-btn mq-btn--submit">
              Submit →
            </button>
          </form>
        </div>
      ) : (
        <div className="mq-results-content">
          <div className="mq-results-header">
            <h2 className="mq-results-title">Your Meditation Personality</h2>
          </div>
          
          <div className="mq-results-card">
            <div className="mq-results-card-inner">
              {/* Left side - Image */}
              <div className="mq-results-image-section">
                <img 
                  src={getPersonalityImage(personality)} 
                  alt={result.title}
                  className="mq-results-image"
                />
              </div>

              {/* Right side - Content */}
              <div className="mq-results-text-section">
                <div className="mq-results-type-header">
                  <span className="mq-results-emoji">{result.emoji}</span>
                  <h3 className="mq-results-type-title">{result.title}</h3>
                </div>
                <p className="mq-results-subtitle">{result.subtitle}</p>
                <p className="mq-results-desc">{result.description}</p>

                {/* Traits */}
                <div className="mq-results-traits">
                  <h4 className="mq-results-section-title">Your Traits</h4>
                  <div className="mq-results-trait-tags">
                    {result.traits.map((trait, idx) => (
                      <span key={idx} className="mq-results-trait-tag">{trait}</span>
                    ))}
                  </div>
                </div>

                {/* Recommended Practices */}
                <div className="mq-results-recommendations">
                  <h4 className="mq-results-section-title">Recommended Practices</h4>
                  <ul className="mq-results-list">
                    {result.recommendations.practices.map((practice, idx) => (
                      <li key={idx}>{practice}</li>
                    ))}
                  </ul>
                </div>

                {/* Tips */}
                <div className="mq-results-tips">
                  <h4 className="mq-results-section-title">Tips for Your Practice</h4>
                  <ul className="mq-results-list">
                    {result.recommendations.tips.map((tip, idx) => (
                      <li key={idx}>{tip}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="mq-results-actions">
              <button type="button" className="mq-btn mq-btn--primary" onClick={onRestart}>
                Take Quiz Again
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
