import { useState } from "react";

function shuffle(items) {
  const result = [...items];

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
}

function createQuestions(vocabulary, count = 10) {
  if (vocabulary.length < 4) {
    return [];
  }

  const selectedWords = shuffle(vocabulary).slice(
    0,
    Math.min(count, vocabulary.length),
  );

  return selectedWords.map((word) => {
    const distractors = shuffle(
      vocabulary.filter((item) => item.id !== word.id),
    ).slice(0, 3);

    return {
      word,
      options: shuffle([word, ...distractors]),
      correctId: word.id,
    };
  });
}

function Quiz({ vocabulary, onBack, onOpenFlashcards, onOpenFavorites }) {
  const [round, setRound] = useState(0);

  return (
    <QuizRound
      key={round}
      vocabulary={vocabulary}
      onBack={onBack}
      onOpenFlashcards={onOpenFlashcards}
      onOpenFavorites={onOpenFavorites}
      onRestart={() => setRound((previous) => previous + 1)}
    />
  );
}

function QuizRound({
  vocabulary,
  onBack,
  onOpenFlashcards,
  onOpenFavorites,
  onRestart,
}) {
  const [questions] = useState(() => createQuestions(vocabulary));
  const [answers, setAnswers] = useState({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showResults, setShowResults] = useState(false);

  const currentQuestion = questions[currentIndex];
  const selectedId = currentQuestion
    ? answers[currentQuestion.word.id]
    : undefined;

  const answeredCount = Object.keys(answers).length;

  const score = questions.filter(
    (question) => answers[question.word.id] === question.correctId,
  ).length;

  function selectAnswer(id) {
    if (!currentQuestion || selectedId !== undefined) {
      return;
    }

    setAnswers((previous) => ({
      ...previous,
      [currentQuestion.word.id]: id,
    }));
  }

  if (questions.length === 0) {
    return (
      <main className="app">
        <QuizNavigation
          onBack={onBack}
          onOpenFlashcards={onOpenFlashcards}
          onOpenFavorites={onOpenFavorites}
        />
        <h1>Quiz</h1>
        <p>At least four vocabulary entries are needed to start.</p>
      </main>
    );
  }

  if (showResults) {
    const percentage = Math.round((score / questions.length) * 100);

    return (
      <main className="app">
        <QuizNavigation
          onBack={onBack}
          onOpenFlashcards={onOpenFlashcards}
          onOpenFavorites={onOpenFavorites}
        />

        <header className="page-header">
          <p className="eyebrow">Finnish-English ICT Vocabulary</p>
          <h1>Quiz Results</h1>
          <p>You have completed the vocabulary quiz.</p>
        </header>

        <section className="quiz-panel">
          <h2>Your Score</h2>
          <p className="quiz-score">
            {score} / {questions.length}
          </p>
          <p>{percentage}% correct</p>

          <button className="quiz-primary-button" onClick={onRestart}>
            Try Again
          </button>

          <button className="quiz-secondary-button" onClick={onBack}>
            Back to Vocabulary List
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className="app">
        <QuizNavigation
          onBack={onBack}
          onOpenFlashcards={onOpenFlashcards}
          onOpenFavorites={onOpenFavorites}
        />

      <header className="page-header">
        <p className="eyebrow">Finnish-English ICT Vocabulary</p>
        <h1>Quiz</h1>
        <p>Choose the correct English meaning.</p>
      </header>

      <section className="quiz-panel">
        <div className="quiz-progress">
          <span>
            Question {currentIndex + 1} of {questions.length}
          </span>
          <span>Score: {score}</span>
        </div>

        <div
          className="quiz-progress-track"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={questions.length}
          aria-valuenow={answeredCount}
        >
          <div
            className="quiz-progress-fill"
            style={{
              width: `${(answeredCount / questions.length) * 100}%`,
            }}
          />
        </div>

        <h2 className="quiz-question">What does this Finnish term mean?</h2>

        <p className="quiz-term">{currentQuestion.word.finnish}</p>

        <div className="quiz-options">
          {currentQuestion.options.map((option) => {
            const isSelected = selectedId === option.id;
            const isCorrect = option.id === currentQuestion.correctId;

            let className = "quiz-option";

            if (selectedId !== undefined && isCorrect) {
              className += " correct";
            } else if (isSelected && !isCorrect) {
              className += " incorrect";
            }

            return (
              <button
                key={option.id}
                className={className}
                onClick={() => selectAnswer(option.id)}
                disabled={selectedId !== undefined}
              >
                {option.english}
              </button>
            );
          })}
        </div>

        {selectedId !== undefined && (
          <div
            className={`quiz-feedback ${
              selectedId === currentQuestion.correctId
                ? "feedback-correct"
                : "feedback-incorrect"
            }`}
            aria-live="polite"
          >
            <strong>
              {selectedId === currentQuestion.correctId
                ? "Correct!"
                : "Not quite."}
            </strong>

            <p>
              {currentQuestion.word.finnish} = {currentQuestion.word.english}
            </p>

            {currentQuestion.word.example && (
              <p>{currentQuestion.word.example}</p>
            )}
          </div>
        )}

        <div className="quiz-actions">
          <button
            className="quiz-secondary-button"
            onClick={() => setCurrentIndex((index) => index - 1)}
            disabled={currentIndex === 0}
          >
            Previous
          </button>

          <button
            className="quiz-primary-button"
            onClick={() => {
              if (currentIndex === questions.length - 1) {
                setShowResults(true);
              } else {
                setCurrentIndex((index) => index + 1);
              }
            }}
            disabled={selectedId === undefined}
          >
            {currentIndex === questions.length - 1
              ? "Finish Quiz"
              : "Next Question"}
          </button>
        </div>
      </section>
    </main>
  );
}

function QuizNavigation({ onBack, onOpenFlashcards, onOpenFavorites }) {
  return (
    <nav className="page-nav">
      <button onClick={onBack}>Vocabulary List</button>
      <button onClick={onOpenFlashcards}>Flashcards</button>
      <button onClick={onOpenFavorites}>Favorites</button>
      <button className="active">Quiz</button>
    </nav>
  );
}

export default Quiz;
