import { useState } from 'react';
import { generateSpellingChoiceProblem } from '../../utils/languageAdapter';
import SpeakButton from './SpeakButton';

function SpellingChooseWord({ mathSettings, onSuccess, onFailure }) {
  const [problem] = useState(() => generateSpellingChoiceProblem(mathSettings));
  const [selected, setSelected] = useState(null);
  const [feedback, setFeedback] = useState(null);

  if (!problem) {
    return <p className="text-sm text-gray-700">Kies een spellingonderwerp om woorden te oefenen.</p>;
  }

  const handleSelect = (option) => {
    if (feedback) return;
    setSelected(option);
    if (option === problem.word) {
      setFeedback('correct');
      setTimeout(onSuccess, 1200);
    } else {
      setFeedback('incorrect');
      onFailure();
      setTimeout(() => {
        setSelected(null);
        setFeedback(null);
      }, 1800);
    }
  };

  return (
    <div className="mx-auto flex w-full max-w-md flex-col gap-4 text-center">
      <p className="text-sm sm:text-base text-gray-700">Welk woord is goed geschreven?</p>
      <div className="flex items-center justify-center gap-2 rounded-xl bg-indigo-50 p-4">
        <p className="text-base sm:text-lg font-semibold text-gray-800">{problem.prompt}</p>
        <SpeakButton text={problem.sentence} className="!w-11 !h-11" />
      </div>
      <div className="grid gap-3">
        {problem.options.map((option) => (
          <button
            key={option}
            type="button"
            disabled={!!feedback}
            onClick={() => handleSelect(option)}
            className={`min-h-11 rounded-xl border-2 p-3 text-base font-bold ${
              selected === option && feedback === 'correct'
                ? 'border-green-500 bg-green-100 text-green-800'
                : selected === option && feedback === 'incorrect'
                  ? 'border-orange-400 bg-orange-100 text-orange-800'
                  : 'border-gray-200 bg-white text-gray-800'
            }`}
          >
            {option}
          </button>
        ))}
      </div>
      {feedback && (
        <p className={`text-sm sm:text-base font-semibold ${feedback === 'correct' ? 'text-green-700' : 'text-orange-700'}`}>
          {feedback === 'correct' ? '🎉 Goed zo!' : '💪 Bijna! Probeer nog eens!'}
        </p>
      )}
    </div>
  );
}

export default SpellingChooseWord;
