import { useState } from 'react';
import { generateSpellingVerbProblem } from '../../utils/languageAdapter';
import SpellingVerbOptions from './SpellingVerbOptions';

function SpellingFiniteVerb({ onSuccess, onFailure }) {
  const [problem] = useState(() => generateSpellingVerbProblem('finite'));
  return (
    <SpellingVerbOptions
      question="Welk woord is de persoonsvorm? Zet de zin in een andere tijd."
      problem={problem}
      onSuccess={onSuccess}
      onFailure={onFailure}
    />
  );
}

export default SpellingFiniteVerb;
