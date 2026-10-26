import { useState } from "react";

function Flashcards({ vocabulary, onBack }) {
  const [showAnswer, setShowAnswer] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  return (
    <main className="app">
      <nav className="page-nav">
        <button onClick={onBack} className="active">
          Vocabulary List
        </button>

        <button className="active">
          Flashcards
        </button>
      </nav>

      <header className="page-header">
        <p className="eyebrow">Finnish-English ICT Vocabulary</p>
        <h1>Flashcards</h1>
        <p>Practise Finnish ICT terminology with flashcards.</p>
      </header>

      <section>
  <h2>Vocabulary Practice</h2>

  {vocabulary.length > 0 ? (
    <article className="word-card">
      <p className="eyebrow">Finnish</p>
      <h3>{vocabulary[currentIndex].finnish}</h3>

      


      {showAnswer ? (
        <p className="translation">{vocabulary[currentIndex].english}</p>
       ) : (
        <p className="translation">Think of the English meaning...</p>
       )}
       <button
        onClick={() => setShowAnswer(!showAnswer)}
       >
        {showAnswer ? "Hide Answer" : "Show Answer"}
      </button>
      <div className="flashcard-navigation">
  <button
    onClick={() => {
      setCurrentIndex((index) => Math.max(0, index - 1));
      setShowAnswer(false);
    }}
    disabled={currentIndex === 0}
  >
    Previous
  </button>

  <span>
    {currentIndex + 1} / {vocabulary.length}
  </span>

  <button
    onClick={() => {
      setCurrentIndex((index) =>
        Math.min(vocabulary.length - 1, index + 1)
      );
      setShowAnswer(false);
    }}
    disabled={currentIndex === vocabulary.length - 1}
  >
    Next
  </button>
</div>
      

      <p className="part-of-speech">
        Part of speech: {vocabulary[currentIndex].partOfSpeech}
      </p>
      <p className="example">{vocabulary[currentIndex].example}</p>
    </article>
  ) : (
    <p>No vocabulary available.</p>
  )}
</section>
    </main>
  );
}

export default Flashcards;
