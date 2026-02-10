import React, { useState, useEffect } from "react"; // <-- include useState & useEffect
import './App.css';  // Import your CSS

// Fruit list with some missing
const allFruits = [
  "Apple", "Apricot", "Avocado", "Banana", "Blackberry", "Blueberry",
  "Cherry", "Coconut", "Cranberry", "Date", "Dragonfruit", "Durian",
  "Elderberry", "Fig", "Gooseberry", "Grape", /* Grapefruit missing */ 
  "Guava", "Honeydew", "Jackfruit", "Kiwi", /* Kumquat missing */ 
  "Lemon", "Lime", "Lychee", "Mango", "Melon", "Mulberry",
  "Nectarine", "Orange", "Papaya", /* Passionfruit missing */ 
  "Peach", "Pear", "Pineapple", "Plum", "Pomegranate",
  "Raspberry", "Starfruit", "Strawberry", "Tangerine", "Watermelon"
];

function FruitsSearch() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);

  useEffect(() => {
    if (query.trim() === '') {
      setResults([]);
      return;
    }

    const timeoutId = setTimeout(() => {
      const filtered = allFruits.filter(fruit =>
        fruit.toLowerCase().includes(query.toLowerCase())
      );
      setResults(filtered);
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [query]);

  return (
    <div className="card">
      <h1>Fruit Search App</h1>
      <form onSubmit={(e) => e.preventDefault()}>
        <label htmlFor="search-input">Search for fruits:</label>
        <input
          id="search-input"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Type a fruit name..."
        />
          <div className="button-group">
    <button
    type="button"
    className="cancel-btn"
    onClick={() => setQuery('')}   // 👈 yahi cut karega
  >
    Cancel
  </button>
</div>

      </form>

      <div id="results">
        {query.trim() === '' ? null : (
          results.length > 0 ? (
            results.map((fruit) => (
              <div key={fruit} className="result-card">
                <h3 className="fruit-name">{fruit}</h3>
              </div>
            ))
          ) : (
            <div className="result-card">
              <p>No results found</p>
            </div>
          )
        )}
      </div>
    </div>
  );
}

function App() {
  return (
    <div className="container">
      <FruitsSearch />
    </div>
  );
}

export default App;
