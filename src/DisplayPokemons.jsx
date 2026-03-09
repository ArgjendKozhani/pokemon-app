import { useState, useEffect } from "react";
import "./DisplayPokemons.css";

function DisplayPokemons() {
  const [pokemons, setPokemons] = useState([]);
  const [limit] = useState(12);
  const [offset, setOffset] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [copiedName, setCopiedName] = useState(null);

  useEffect(() => {
    async function fetchPokemons() {
      setLoading(true);
      setError(null);
      try {
        const url = `https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`;
        const response = await fetch(url);
        if (!response.ok) throw new Error("Request failed");
        const data = await response.json();
        setPokemons((prev) => [...prev, ...data.results]);
      } catch {
        setError("Failed to load Pokémon. Please check your connection and try again.");
      } finally {
        setLoading(false);
      }
    }
    fetchPokemons();
  }, [limit, offset]);

  function getPokemonId(url) {
    const parts = url.split("/").filter(Boolean);
    return parts[parts.length - 1];
  }

  function handleCopy(pokemonName) {
    navigator.clipboard.writeText(pokemonName);
    setCopiedName(pokemonName);
    setTimeout(() => setCopiedName(null), 1500);
  }

  return (
    <section className="pokedex-section">
      <h2 className="section-title">Browse Pokémon</h2>
      <p className="section-subtitle">
        Click a Pokémon's name to copy it, then paste it in the search bar above.
      </p>

      {error && <p className="dp-error-message">{error}</p>}

      <div className="cards">
        {pokemons.map((pokemon) => {
          const id = getPokemonId(pokemon.url);
          return (
            <div key={pokemon.name} className="card" onClick={() => handleCopy(pokemon.name)} title="Click to copy name">
              <img
                src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`}
                alt={pokemon.name}
                loading="lazy"
              />
              <p className="pokemon-name">{pokemon.name}</p>
              {copiedName === pokemon.name && (
                <span className="copied-badge">✓ Copied!</span>
              )}
            </div>
          );
        })}
      </div>

      {loading && <p className="loading-text">Loading Pokémon…</p>}

      {!loading && (
        <button className="load-btn" onClick={() => setOffset((prev) => prev + limit)}>
          Load More
        </button>
      )}
    </section>
  );
}

export default DisplayPokemons;
