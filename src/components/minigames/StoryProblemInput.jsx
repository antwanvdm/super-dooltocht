import { useState } from 'react';
import { generateStoryProblem } from '../../utils/storyProblemGenerator';

function StoryProblemInput({ mathSettings, onSuccess, onFailure }) {
  const [problem] = useState(() => generateStoryProblem(mathSettings));
  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState('');
  const [warning, setWarning] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!problem) return;

    if (answer.trim() === '') {
      setWarning('Vul eerst je antwoord in.');
      return;
    }

    setWarning('');
    if (Number.isSafeInteger(Number(answer)) && Number(answer) === problem.answer) {
      setFeedback('correct');
      setTimeout(onSuccess, 900);
    } else {
      setFeedback('wrong');
      onFailure();
      setTimeout(() => setFeedback(''), 1400);
    }
  };

  if (!problem) return null;

  return (
    <form className="mx-auto max-w-2xl text-center" onSubmit={handleSubmit}>
      <p className="text-gray-600 text-sm sm:text-lg mb-3">
        Lees het verhaaltje en vul het antwoord in.
      </p>
      <p className="mb-4 sm:mb-6 rounded-2xl bg-blue-50 p-4 sm:p-6 text-lg sm:text-2xl font-semibold leading-relaxed text-gray-800">
        {problem.question}
      </p>

      <label htmlFor="story-problem-answer" className="sr-only">
        Jouw antwoord
      </label>
      <input
        id="story-problem-answer"
        aria-label="Jouw antwoord"
        type="number"
        inputMode="numeric"
        min="0"
        step="1"
        value={answer}
        disabled={feedback === 'correct'}
        onChange={(event) => {
          setAnswer(event.target.value);
          setFeedback('');
          setWarning('');
        }}
        className={`min-h-12 w-36 rounded-xl border-2 px-3 py-2 text-center text-2xl font-bold outline-none focus:border-blue-500 ${
          feedback === 'wrong'
            ? 'border-orange-300 bg-orange-50'
            : 'border-gray-300'
        }`}
      />

      <div className="mt-4 flex flex-col items-center gap-3">
        <button
          type="submit"
          disabled={feedback === 'correct'}
          className="min-h-12 rounded-xl bg-blue-500 px-6 py-3 text-lg font-bold text-white shadow hover:bg-blue-600"
        >
          Controleer antwoord
        </button>
        {warning && (
          <p aria-live="polite" className="text-sm font-semibold text-orange-700">
            {warning}
          </p>
        )}
        {feedback && (
          <p
            aria-live="polite"
            className={`text-base sm:text-lg font-bold ${
              feedback === 'correct' ? 'text-green-600' : 'text-orange-600'
            }`}
          >
            {feedback === 'correct'
              ? '🎉 Super! Je hebt het goed!'
              : '💪 Bijna! Probeer nog eens!'}
          </p>
        )}
      </div>
    </form>
  );
}

export default StoryProblemInput;
