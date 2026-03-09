import SearchPokemon from "./SearchPokemon.jsx";
import DisplayPokemons from "./DisplayPokemons.jsx";
import "./App.css";

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">⚡ PokéDex</h1>
        <p className="app-subtitle">Search and explore all Pokémon</p>
      </header>
      <main>
        <SearchPokemon />
        <DisplayPokemons />
      </main>
    </div>
  );
}

export default App;
