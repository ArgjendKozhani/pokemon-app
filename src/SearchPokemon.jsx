import { useState } from "react";
import "./SearchPokemon.css";

function SearchPokemon() {
  const [data, setData] = useState(null);
  const [name, setName] = useState("");

  async function fetchPokemon() {
    if (!name) return; 

    try {
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
      if (!response.ok) throw new Error("Could not fetch the data");

      const pokeData = await response.json();
      setData(pokeData);
      console.log(pokeData);
    } catch (err) {
      console.error("Could not fetch data", err);
      setData(null);
    }
  }

 

  function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  return (
    <>
      <input
        type="text"
        className="search-input"
        value={name}
        onChange={(e) => setName(e.target.value.toLowerCase())}
        placeholder="Enter Pokémon name"
      />
      <button className="search-button" onClick={fetchPokemon}>
        Search
      </button>

    <div className="container">
    

      {data && (
        <>
        <div className="big-img">
          {data.sprites?.front_default && (
            <img className="pokemon-img" src={data.sprites.front_default} alt={capitalize(data.name)} />
          )}
          </div>
          <div className="pokemon-info">
            <p>Name : {capitalize(data.name)}</p>
            <p>
              Ability : {" "}
              {data.abilities?.length > 0
                ? capitalize(data.abilities[0].ability.name)
                : "N/A"}
            </p>
            <p>
              Best Move : {" "}
              {data.moves?.length > 0
                ? capitalize(data.moves[0].move.name)
                : "N/A"}
            </p>

            {data.stats[0] && (
              <p>💓 {capitalize(data.stats[0].stat.name)} - {data.stats[0].base_stat}</p>
            )}
            {data.stats[1] && (
              <p>💥 {capitalize(data.stats[1].stat.name)} - {data.stats[1].base_stat}</p>
            )}
            {data.stats[2] && (
              <p>🛡️ {capitalize(data.stats[2].stat.name)} - {data.stats[2].base_stat}</p>
            )}
            {data.stats[3] && (
              <p>🐦‍🔥 {capitalize(data.stats[3].stat.name)} - {data.stats[3].base_stat}</p>
            )}
            {data.stats[4] && (
              <p>🪖 {capitalize(data.stats[4].stat.name)} - {data.stats[4].base_stat}</p>
            )}
            {data.stats[5] && (
              <p>⚡ {capitalize(data.stats[5].stat.name)} - {data.stats[5].base_stat}</p>
            )}
          </div>
        </>
      )}
    </div>
    </>
    
  );
}

export default SearchPokemon;
