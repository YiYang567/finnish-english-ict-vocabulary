
import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [vocabulary, setVocabulary] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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

  return (
    <main className="app">
      <header className="page-header">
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
  />

      <p>{vocabulary.length} vocabulary entries</p>



        <div className="vocabulary-list">
          {vocabulary.map((word) => (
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
