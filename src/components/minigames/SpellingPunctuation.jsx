import { useState } from 'react';
import { SPELLING_PUNCTUATION } from '../../utils/languageData';

function SpellingPunctuation({ onSuccess, onFailure }) {
  const [problem] = useState(() => SPELLING_PUNCTUATION[Math.floor(Math.random() * SPELLING_PUNCTUATION.length)]);
  const [feedback, setFeedback] = useState(null);
  const [selected, setSelected] = useState(null);

  const handleSelect = (answer) => {
    if (feedback) return;
    setSelected(answer);
    if (answer === problem.answer) {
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
      <p className="text-sm sm:text-base text-gray-700">{problem.context} Welk teken past aan het einde?</p>
      <p className="rounded-xl bg-indigo-50 p-4 text-base sm:text-lg font-semibold text-gray-800">{problem.sentence} ___</p>
      <div className="grid grid-cols-2 gap-3">
        {[{ mark: '.', label: 'Punt' }, { mark: '!', label: 'Uitroepteken' }].map(({ mark, label }) => (
          <button
            key={mark}
            type="button"
            disabled={!!feedback}
            onClick={() => handleSelect(mark)}
            className={`min-h-11 rounded-xl border-2 p-3 text-base font-bold ${
              selected === mark && feedback === 'correct'
                ? 'border-green-500 bg-green-100 text-green-800'
                : selected === mark && feedback === 'incorrect'
                  ? 'border-orange-400 bg-orange-100 text-orange-800'
                  : 'border-gray-200 bg-white text-gray-800'
            }`}
          >
            {label} {mark}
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

export default SpellingPunctuation;
