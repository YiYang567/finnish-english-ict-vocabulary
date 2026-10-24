import { useState } from "react";

function Flashcards({ vocabulary, onBack }) {
  const [showAnswer, setShowAnswer] = useState(false);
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
      <h3>{vocabulary[0].finnish}</h3>

      


      {showAnswer ? (
        <p className="translation">{vocabulary[0].english}</p>
       ) : (
        <p className="translation">Think of the English meaning...</p>
       )}
       <button
        onClick={() => setShowAnswer(!showAnswer)}
       >
        {showAnswer ? "Hide Answer" : "Show Answer"}
      </button>





      <p className="part-of-speech">
        Part of speech: {vocabulary[0].partOfSpeech}
      </p>
      <p className="example">{vocabulary[0].example}</p>
    </article>
  ) : (
    <p>No vocabulary available.</p>
  )}
</section>
    </main>
  );
}

export default Flashcards;
