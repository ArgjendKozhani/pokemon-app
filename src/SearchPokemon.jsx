import { useState } from "react";
import "./SearchPokemon.css";

const STAT_ICONS = {
  hp: "💓",
  attack: "💥",
  defense: "🛡️",
  "special-attack": "🔥",
  "special-defense": "🪖",
  speed: "⚡",
};

function capitalize(str) {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function SearchPokemon() {
  const [data, setData] = useState(null);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function fetchPokemon() {
    const trimmed = name.trim().toLowerCase();
    if (!trimmed) return;

    setLoading(true);
    setError(null);
    setData(null);

    try {
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${trimmed}`);
      if (!response.ok) throw new Error("Not found");
      const pokeData = await response.json();
      setData(pokeData);
    } catch {
      setError(`No Pokémon found for "${name.trim()}". Check the spelling and try again.`);
    } finally {
      setLoading(false);
    }
  }

  function handleKeyDown(e) {
    if (e.key === "Enter") fetchPokemon();
  }

  const imgSrc =
    data?.sprites?.other?.["official-artwork"]?.front_default ||
    data?.sprites?.front_default;

  return (
    <section className="search-section">
      <div className="search-bar">
        <input
          type="text"
          className="search-input"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Enter Pokémon name…"
          aria-label="Pokémon name search"
        />
        <button className="search-button" onClick={fetchPokemon} disabled={loading}>
          {loading ? "Searching…" : "Search"}
        </button>
      </div>

      {error && <p className="sp-error-message">{error}</p>}

      {data && (
        <div className="pokemon-card">
          <div className="pokemon-artwork">
            {imgSrc && (
              <img className="pokemon-img" src={imgSrc} alt={capitalize(data.name)} />
            )}
          </div>
          <div className="pokemon-info">
            <h3 className="pokemon-title">
              <span className="pokemon-id">#{String(data.id).padStart(3, "0")}</span>
              {capitalize(data.name)}
            </h3>

            {data.types?.length > 0 && (
              <div className="type-badges">
                {data.types.map((t) => (
                  <span key={t.type.name} className={`type-badge type-${t.type.name}`}>
                    {capitalize(t.type.name)}
                  </span>
                ))}
              </div>
            )}

            <div className="info-grid">
              <div className="info-item">
                <span className="info-label">Ability</span>
                <span className="info-value">
                  {data.abilities?.length > 0
                    ? capitalize(data.abilities[0].ability.name)
                    : "N/A"}
                </span>
              </div>
              <div className="info-item">
                <span className="info-label">Best Move</span>
                <span className="info-value">
                  {data.moves?.length > 0
                    ? capitalize(data.moves[0].move.name)
                    : "N/A"}
                </span>
              </div>
            </div>

            <div className="stats">
              <h4 className="stats-title">Base Stats</h4>
              {data.stats.map((s) => (
                <div key={s.stat.name} className="stat-row">
                  <span className="stat-icon">{STAT_ICONS[s.stat.name] ?? "📊"}</span>
                  <span className="stat-name">{capitalize(s.stat.name)}</span>
                  <div className="stat-bar-bg">
                    <div
                      className="stat-bar-fill"
                      style={{ width: `${Math.min((s.base_stat / 255) * 100, 100)}%` }}
                    />
                  </div>
                  <span className="stat-value">{s.base_stat}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default SearchPokemon;
