
import { useEffect, useState } from "react";
import "./App.css";
import Flashcards from "./Flashcards";
import Favorites from "./Favorites";
import Quiz from "./Quiz";

function normalizeFinnishSearch(value) {
  return value.toLowerCase().replace(/ä/g, "a").replace(/ö/g, "o");
}

function App() {
  const [vocabulary, setVocabulary] = useState([]);
  const [currentPage, setCurrentPage] = useState(() => {
  const savedPage = localStorage.getItem("ict-vocabulary-current-page");

  const validPages = ["vocabulary", "flashcards", "favorites","quiz"];

  return validPages.includes(savedPage) ? savedPage : "vocabulary";
});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const [favorites, setFavorites] = useState(() => {
    try {
      const savedFavorites = localStorage.getItem(
        "ict-vocabulary-favorites"
    );

      return savedFavorites ? JSON.parse(savedFavorites) : [];
    } catch {
      return [];
  }
});



  const filteredVocabulary = vocabulary.filter((word) => {
  const search = normalizeFinnishSearch(searchTerm.trim());

  const matchesSearch =
    normalizeFinnishSearch(word.finnish).includes(search) ||
    word.english.toLowerCase().includes(search);

  const matchesCategory =
    selectedCategory === "All" ||
    word.category === selectedCategory;

  return matchesSearch && matchesCategory;
});
useEffect(() => {
  localStorage.setItem(
    "ict-vocabulary-favorites",
    JSON.stringify(favorites)
  );
}, [favorites]); 
useEffect(() => {
  localStorage.setItem(
    "ict-vocabulary-current-page",
    currentPage
  );
}, [currentPage]);

  useEffect(() => {
    async function fetchVocabulary() {
      try {
        const response = await fetch(
          "http://localhost:3001/api/vocabulary"
        );

        if (!response.ok) {
          throw new Error("Failed to load vocabulary");
        }

        const data = await response.json();
        setVocabulary(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchVocabulary();
  }, []);

  if (loading) {
    return <p>Loading vocabulary...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  if (currentPage === "quiz") {
  return (
    <Quiz
      vocabulary={vocabulary}
      onBack={() => setCurrentPage("vocabulary")}
      onOpenFlashcards={() => setCurrentPage("flashcards")}
      onOpenFavorites={() => setCurrentPage("favorites")}
    />
  );
}

  if (currentPage === "flashcards") {
  return (
    <Flashcards
      vocabulary={vocabulary}
      favorites={favorites}
      setFavorites={setFavorites}
      onBack={() => setCurrentPage("vocabulary")}
      onOpenFavorites={() => setCurrentPage("favorites")}
      onOpenQuiz={() => setCurrentPage("quiz")}
/>
  );
}
  if (currentPage === "favorites") {
  return (
    <Favorites
      vocabulary={vocabulary}
      favorites={favorites}
      onBack={() => setCurrentPage("vocabulary")}
      onOpenFlashcards={() => setCurrentPage("flashcards")}
      setFavorites={setFavorites}
      onOpenQuiz={() => setCurrentPage("quiz")}
    />
  );
}

    return (
    <main className="app">
      <header className="page-header">
        <nav className="page-nav">
          <button
             onClick={() => setCurrentPage("vocabulary")}
             className={currentPage === "vocabulary" ? "active" : ""}
            >
             Vocabulary List
          </button>

          <button
            onClick={() => setCurrentPage("flashcards")}
            className={currentPage === "flashcards" ? "active" : ""}>
            Flashcards
          </button>
          <button
            onClick={() => setCurrentPage("favorites")}
            className={currentPage === "favorites" ? "active" : ""}>
            Favorites
          </button>
          <button
          onClick={() => setCurrentPage("quiz")}className={currentPage === "quiz" ? "active" : ""}>
            Quiz
            </button>
        </nav>
        <p className="eyebrow">Finnish-English ICT Vocabulary</p>
        <h1>ICT Vocabulary Learning</h1>
        <p>
          Learn Finnish ICT terminology with English translations
          and example sentences.
        </p>
      </header>

      <section className="vocabulary-section">
        <h2>Vocabulary List</h2>

      <input
        type="text"
        placeholder="Search Finnish or English..."
        className="search-input"
        value={searchTerm}
        onChange={(event) => setSearchTerm(event.target.value)}
      />
      <select
        className="category-select"
        value={selectedCategory}
        onChange={(event) => setSelectedCategory(event.target.value)}
      >
        <option value="All">All Categories</option>
        <option value="Programming">Programming</option>
        <option value="Software Development">Software Development</option>
        <option value="Database">Databases</option>
        <option value="Networks and Systems">Networks and Systems</option>
        <option value="Cybersecurity">Cybersecurity</option>
        <option value="Development Tools and Practices">
           Development Tools and Practices
      </option>
   </select>



      <p>
        {filteredVocabulary.length} words
      </p>

  




        <div className="vocabulary-list">
          {filteredVocabulary.map((word) => (
            <article className="word-card" key={word.id}>
              <div className="word-heading">
                <h3>{word.finnish}</h3>
                <span className="category">{word.category}</span>
              </div>

              <p className="translation">{word.english}</p>
              <p className="part-of-speech">
                Part of speech: {word.partOfSpeech}
              </p>
              <p className="example">{word.example}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export default App;
