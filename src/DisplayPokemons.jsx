import { useState, useEffect } from "react";
import "./DisplayPokemons.css"

function DisplayPokemons() {
    const [pokemons, setPokemons] = useState([]);
    const [limit] = useState(4);
    const [offset, setOffset] = useState(0);

    useEffect(() => {
        async function showPokemons() {
            const url = `https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`;
            const response = await fetch(url);
            const showData = await response.json();

            setPokemons(prev => [...prev, ...showData.results]);
        }

        showPokemons();
    }, [limit, offset]);

   return (
  <>
    <h2>Pokemons </h2>
    <h2 className="orange">(Hover on pokemon name to copy it then paste it <br />
    on search so you can view its stats)</h2> 

    <div className="cards">
      {pokemons.map((pokemon, index) => (
        <div key={pokemon.name} className="card">
          <img
            src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${index + 1}.png`}
            alt={pokemon.name}
          />
       <p
  onClick={() => {
    navigator.clipboard.writeText(pokemon.name);
    alert("Copied! Name now paste it on the search input");
  }}
>
  {pokemon.name}
</p>
        </div>
      ))}
    </div>

    <button onClick={() => setOffset(prev => prev + limit)}>
      Load more
    </button>
  </>
);

}

export default DisplayPokemons;
