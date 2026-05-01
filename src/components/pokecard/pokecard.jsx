import "./pokecard.css";

export default function Pokecard({ poke }) {
  return (
    <div className="pokeCard">
      <h2 className="pokeName">{poke.name}</h2>

      <img
        className="pokeImg"
        src={poke.sprites.other["official-artwork"].front_default}
        alt={poke.name}
      />

      <div className="pokeInfo">
        <span className="pokeTypes">
          Types: {poke.types.map((t) => t.type.name).join(", ")}
        </span>

        <span className="pokeExp">Exp: {poke.base_experience}</span>
      </div>
    </div>
  );
}
