import PokemonList, { PokemonItem } from "./PokemonList";

export default async function Home() {

const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=100");

if(!response.ok){
throw new Error('Erreur HTTP ${response.status}');
}

const data = await response.json();
const pokemons: PokemonItem[] = data.results;

return <PokemonList pokemons={pokemons} />

}
