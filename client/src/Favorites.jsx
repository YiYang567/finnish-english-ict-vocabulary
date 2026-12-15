
function Favorites({ 
    vocabulary,
     favorites,
     onBack, 
     onOpenFlashcards,
     setFavorites,
     onOpenQuiz,
     }) {
  const favoriteWords = vocabulary.filter((word) =>
    favorites.includes(word.id)
  );
  function removeFavorite(id) {
    setFavorites((previousFavorites) =>
      previousFavorites.filter((favoriteId) => favoriteId !== id)
    );
  }


  return (
    <main className="app">
      <nav className="page-nav">
        <button onClick={onBack}>
          Vocabulary List</button>
        <button onClick={onOpenFlashcards}>
          Flashcards
        </button>
        <button className="active">
          Favorites
        </button>
        <button onClick={onOpenQuiz}>
          Quiz</button>
      </nav>

      <header className="page-header">
        <p className="eyebrow">Finnish-English ICT Vocabulary</p>
        <h1>Favorites</h1>
        <p>Review and manage your saved ICT vocabulary.</p>
      </header>

      <section className="vocabulary-section">
        <h2>Your Favorite Words</h2>

        <p>
          {favoriteWords.length} favorite word(s)
        </p>

        {favoriteWords.length > 0 ? (
          <div className="vocabulary-list">
            {favoriteWords.map((word) => (
              <article className="word-card" key={word.id}>
                <div className="word-heading">
                  <h3>{word.finnish}</h3>
                  <span className="category">
                    {word.category}
                  </span>
                </div>

                <p className="translation">{word.english}</p>

                <p className="part-of-speech">
                  Part of speech: {word.partOfSpeech}
                </p>

                <p className="example">{word.example}</p>
                <button
                  className="remove-favorite-button"
                  onClick={() => removeFavorite(word.id)}
                >
                  ♥ Remove Favorite
                </button>
              </article>
            ))}
          </div>
        ) : (
          <p>
            You have no favorite words yet.
            Add words to your favorites from Flashcards.
          </p>
        )}
      </section>
    </main>
  );
}

export default Favorites;
