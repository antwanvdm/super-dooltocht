import { useState } from 'react';
import { generateWrongAnswers } from '../../utils/difficultyAdapter';
import { generateStoryProblem } from '../../utils/storyProblemGenerator';

function StoryProblemMultipleChoice({ mathSettings, onSuccess, onFailure }) {
  const [{ problem, options }] = useState(() => {
    const nextProblem = generateStoryProblem(mathSettings);
    return {
      problem: nextProblem,
      options: [
        nextProblem.answer,
        ...generateWrongAnswers(nextProblem.answer, 3),
      ].sort(() => Math.random() - 0.5),
    };
  });
  const [selected, setSelected] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);

  const handleSelect = (answer, index) => {
    if (showFeedback) return;
    setSelected(index);
    setShowFeedback(true);

    if (answer === problem.answer) {
      setTimeout(onSuccess, 900);
    } else {
      onFailure();
      setTimeout(() => {
        setSelected(null);
        setShowFeedback(false);
      }, 1400);
    }
  };

  if (!problem) return null;

  return (
    <div className="text-center">
      <p className="text-gray-600 text-sm sm:text-lg mb-3">
        Lees het verhaaltje en kies het antwoord.
      </p>
      <p className="mx-auto mb-4 sm:mb-6 max-w-2xl rounded-2xl bg-blue-50 p-4 sm:p-6 text-lg sm:text-2xl font-semibold leading-relaxed text-gray-800">
        {problem.question}
      </p>

      <div className="mx-auto grid max-w-lg grid-cols-2 gap-2 sm:gap-4">
        {options.map((option, index) => (
          <button
            key={`${option}-${index}`}
            type="button"
            onClick={() => handleSelect(option, index)}
            disabled={showFeedback}
            className={`min-h-12 rounded-xl border-2 px-3 py-3 text-xl sm:text-2xl font-bold transition-colors disabled:cursor-not-allowed ${
              selected === index
                ? option === problem.answer
                  ? 'border-green-600 bg-green-500 text-white'
                  : 'border-orange-300 bg-orange-100 text-orange-800'
                : 'border-blue-200 bg-white text-gray-800 hover:bg-blue-50'
            }`}
          >
            {option}
          </button>
        ))}
      </div>

      {showFeedback && (
        <p
          aria-live="polite"
          className={`mt-4 text-base sm:text-lg font-bold ${
            options[selected] === problem.answer
              ? 'text-green-600'
              : 'text-orange-600'
          }`}
        >
          {options[selected] === problem.answer
            ? '🎉 Super! Je hebt het goed!'
            : '💪 Bijna! Probeer nog eens!'}
        </p>
      )}
    </div>
  );
}

export default StoryProblemMultipleChoice;
