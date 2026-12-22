import { useState } from 'react';
import { generateSpellingDictationProblem } from '../../utils/languageAdapter';
import SpellingReferenceCard from './SpellingReferenceCard';
import SpeakButton from './SpeakButton';

function SpellingTypeWord({ mathSettings, onSuccess, onFailure, theme }) {
  const [problem] = useState(() => generateSpellingDictationProblem(mathSettings));
  const [typedWord, setTypedWord] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [showWord, setShowWord] = useState(() => !window.speechSynthesis);
  const [showReference, setShowReference] = useState(false);

  if (!problem) {
    return <p className="text-sm text-gray-700">Kies een spellingonderwerp om woorden te oefenen.</p>;
  }

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!typedWord.trim() || feedback) return;
    const normalize = (value) => value.trim().replace(/[‘’]/g, "'");
    const typed = normalize(typedWord);
    const expected = normalize(problem.word);
    const correct = problem.categoryId === 13
      ? typed === expected
      : typed.toLocaleLowerCase('nl') === expected.toLocaleLowerCase('nl');

    if (correct) {
      setFeedback('correct');
      setTimeout(onSuccess, 1200);
    } else {
      setFeedback('incorrect');
      onFailure();
      setTimeout(() => setFeedback(null), 1800);
    }
  };

  return (
    <div className="text-center">
      <div className="flex justify-end mb-3">
        <button
          type="button"
          onClick={() => setShowReference(true)}
          className="min-h-11 rounded-lg bg-indigo-50 px-3 text-xs sm:text-sm font-semibold text-indigo-700"
        >
          📋 Categoriekaart
        </button>
      </div>
      <p className="text-sm sm:text-base text-gray-600">
        {window.speechSynthesis
          ? 'Luister naar de zin. Daarna hoor je welk woord je moet schrijven.'
          : 'Voorlezen is niet beschikbaar. Typ het woord over.'}
      </p>
      <div className="my-4 flex flex-wrap items-center justify-center gap-3">
        <SpeakButton text={`${problem.sentence} Schrijf: ${problem.word}.`} className="!w-12 !h-12" />
        <button
          type="button"
          onClick={() => setShowWord(!showWord)}
          className="min-h-11 rounded-lg bg-gray-100 px-3 text-sm font-semibold text-gray-700"
        >
          {showWord ? 'Verberg woord' : 'Toon woord zonder geluid'}
        </button>
      </div>
      {showWord && <p className="mb-4 text-2xl sm:text-3xl font-bold text-gray-800">{problem.word}</p>}
      <form onSubmit={handleSubmit} className="mx-auto max-w-sm">
        <input
          type="text"
          value={typedWord}
          onChange={(event) => setTypedWord(event.target.value)}
          aria-label="Typ het woord"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          className="w-full rounded-xl border-2 border-gray-300 p-3 text-center text-xl sm:text-2xl outline-none focus:border-indigo-500"
        />
        <button
          type="submit"
          disabled={!typedWord.trim() || !!feedback}
          className="mt-3 min-h-11 w-full rounded-xl bg-indigo-600 px-4 py-3 font-bold text-white disabled:opacity-50"
        >
          Controleer ✓
        </button>
      </form>
      {feedback && (
        <p className={`mt-4 text-sm sm:text-base font-semibold ${feedback === 'correct' ? 'text-green-700' : 'text-orange-700'}`}>
          {feedback === 'correct' ? '🎉 Goed zo!' : '💪 Bijna! Probeer nog eens!'}
        </p>
      )}
      {showReference && (
        <SpellingReferenceCard onClose={() => setShowReference(false)} theme={theme} selectedCategories={mathSettings?.spellingCategories} />
      )}
    </div>
  );
}

export default SpellingTypeWord;
