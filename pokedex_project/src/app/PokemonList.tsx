"use client" // toujours preciser , sinon c'rst un server component et on ne peut pas utiliser useState et useEffect

import { useState } from "react";
import style from "./page.module.css";

interface PokemonItem {
  name: string;
  url: string;
}

interface PokemonInfos {
    id: number;
    name: string;
    height: number;
    weight: number;
    sprites: {
        front_default: string;
        other?: {
            "official_artwork"?: {
                front_degault: string;
            }
        }
    }
}

types: { type: { name: string } []};
abilities: { ability: { name: string } }[];
stats: {base_stat: number; stat: { name: string } }[];

export default function PokemonList({ pokemons: PokemonItem[] }){

const [search , setSearch] = useState<string>("");
const [selectedPokemon , setSelectedPokemon] = useState<PokemonInfos | null>(null);

const filteredPokemons = pokemons.filter((pokemon) => {
    pokemon.name.toLowerCase().includes(search.toLowerCase())
});
  
const selectPokemon = async (url: string) => {
    try{
        const response = await fetch(url);
        if(!response.ok){
            throw new Error('Erreur HTTP ${response.status}');
        }
        const data: PokemonInfos = await response.json();
        setSelectedPokemon(data);
    }catch (err){
        console.error("Erreur lors du chargement des details : " , err);
    }
};

return (
    <div className={style.pokelist}>
      <input
        type="text"
        placeholder="Rechercher..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className={style.pokeFinder}
      />

      {selectedPokemon && (
        <div className={style.pokemon}>
          <img
            style={{ margin: "0 auto", display: "block" }}
            src={
              selectedPokemon.sprites.other?.["official_artwork"]?.front_default ||
              selectedPokemon.sprites.front_default
            }
            alt={selectedPokemon.name}
            width={180}
          />
          <p className={style.pokemonName}>{selectedPokemon.name.toUpperCase()}</p>

          <div className={style.definition}>
            <p>
              <strong>Types :</strong>{" "}
              {selectedPokemon.types.map((t) => t.type.name).join(", ")}
            </p>
            <p>
              <strong>Taille :</strong> {selectedPokemon.height / 10} m
            </p>
            <p>
              <strong>Poids :</strong> {selectedPokemon.weight / 10} kg
            </p>
            <p>
              <strong>Talents :</strong>{" "}
              {selectedPokemon.abilities.map((a) => a.ability.name).join(", ")}
            </p>
            <div>
              <strong>Statistiques :</strong>
              <ul>
                {selectedPokemon.stats.map((s) => (
                  <li key={s.stat.name}>
                    {s.stat.name} : {s.base_stat}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {filteredPokemons.map((pokemon) => {
        const id = pokemon.url.split("/").filter(Boolean).pop();
        const image_pokemon = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;

        return (
          <div
            className={style.card}
            key={id}
            onClick={() => selectPokemon(pokemon.url)}
            style={{
              border: "solid 1px white",
              padding: "10px",
              width: "auto",
              height: "100%",
              borderRadius: "10px",
              boxShadow: "0 0 2px rgba(255, 255, 255, 0.5)",
              cursor: "pointer",
            }}
          >
            <img
              style={{ margin: "0 auto", display: "block" }}
              src={image_pokemon}
              alt={pokemon.name}
            />
            <p className={style.pokemonName}>{pokemon.name}</p>
          </div>
        );
      })}
    </div>
  );
}
