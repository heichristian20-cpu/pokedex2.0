import PokedexGrid from "../components/PokedexGrid.jsx";
import { POKEMONS } from "../lib/pokemonData.js";

export default function Home() {
  return <PokedexGrid pokemons={POKEMONS} />;
}
