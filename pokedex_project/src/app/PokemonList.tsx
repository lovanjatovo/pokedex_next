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

const [search , setSearch] = useState<string>("");
const [pokemons , setPokemons] = useState<PokemonItem[]>([]);
  
  return (<>
  <div className={style.pokelist}>
    <input type="text"
    placeholder="Rechercher..."
    value={search}
    onChange={(o) => setSearch(o.target.value)}
    className={style.pokeFinder} />
    {pokemons.map((pokemon) => {
      const id = pokemon.url.split("/").filter(Boolean).pop();
      const image_pokemon = `https://raw.githubusercontent.com/pokeAPI/sprites/master/sprites/pokemon/${id}.png`;

      return (
        <div className={style.card} style={{ border: "solid 1px white" , padding: "10px" , width: "auto" , height: "100%" , borderRadius: "10px" , boxShadow: "0 0 2px rgba(255, 255, 255, 0.5)" }} 
        key={id}>
          <img style={{ margin: "0 auto" , display: "block" }} src={image_pokemon} alt={pokemon.name} />
          <p className={style.pokemonName}>{pokemon.name}</p>
        </div>
        <div className={style.pokemon}>
          <img style={{ margin: "0 auto" , display: "block" }} src={image_pokemon} alt={pokemon.name} />
          <p className={style.pokemonName}>{pokemon.name}</p>
          <h1 className={style.definition}></h1>
        </div>
      );
    })}
  </div>
  </>);
