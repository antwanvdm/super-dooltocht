import { useState } from 'react';
import { generateSpellingVerbProblem } from '../../utils/languageAdapter';
import SpellingVerbOptions from './SpellingVerbOptions';

function SpellingInfinitive({ onSuccess, onFailure }) {
  const [problem] = useState(() => generateSpellingVerbProblem('infinitive'));
  return (
    <SpellingVerbOptions
      question={`Wat is het hele werkwoord van "${problem.verb}"?`}
      problem={problem}
      onSuccess={onSuccess}
      onFailure={onFailure}
    />
  );
}

export default SpellingInfinitive;
