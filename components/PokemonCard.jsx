import { DEFAULT_TYPE_COLOR, TYPE_COLORS } from "../lib/typeColors.js";
import { capitalize, formatId } from "../lib/utils.js";

export default function PokemonCard({ pokemon }) {
  const name = capitalize(pokemon.name);

  return (
    <article className="card">
      <span className="badge">{formatId(pokemon.id)}</span>

      <div className="imageWrap">
        <img src={pokemon.image} alt={name} loading="lazy" className="image" />
      </div>

      <h2 className="name">{name}</h2>

      <div className="typeRow">
        {pokemon.types.map((type) => (
          <span
            key={type}
            className="typePill"
            style={{ backgroundColor: TYPE_COLORS[type] || DEFAULT_TYPE_COLOR }}
          >
            {type}
          </span>
        ))}
      </div>
    </article>
  );
}
