import { useState } from 'react';
import { generateSpellingPastTenseProblem } from '../../utils/languageAdapter';
import SpellingVerbOptions from './SpellingVerbOptions';

function SpellingPastTense({ onSuccess, onFailure }) {
  const [problem] = useState(generateSpellingPastTenseProblem);
  return (
    <SpellingVerbOptions
      question={`Wat is de verleden tijd van "${problem.verb}" in deze zin?`}
      problem={problem}
      onSuccess={onSuccess}
      onFailure={onFailure}
    />
  );
}

export default SpellingPastTense;
