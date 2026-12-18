"use client" // toujours preciser , sinon c'rst un server component et on ne peut pas utiliser useState et useEffect

// import Image from "next/image";
import style from "./page.module.css";
import { useEffect , useState } from "react";

interface PokemonItem {
  name: string;
  url: string;
}

export default function Home() {

const [search , setSearch] = useState<string>("");
const [pokemons , setPokemons] = useState<PokemonItem[]>([]);

  useEffect(()=> {
    fetch("https://pokeapi.co/api/v2/pokemon?limit=100")
    .then((response) => {
      if(!response.ok){
        throw new Error('Erreur HTTP ${response.status}');
      }
      return response.json();
    })
    .then((data) => {
      setPokemons(data.results);
    })
    .catch((err) => {
      console.error("Erreur lors du chargement : " , err);
    })
  },[]);
  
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










    /* <div className={styles.page}>
      <main className={styles.main}>
        <Image
          className={styles.logo}
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />
        <div className={styles.intro}>
          <h1>
            To get started, edit the{" "}
            <code className={styles.code}>page.tsx</code> file.
          </h1>
          <p>
            Looking for a starting point or more instructions? Head over to{" "}
            <a
              href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              target="_blank"
              rel="noopener noreferrer"
            >
              Templates
            </a>{" "}
            or the{" "}
            <a
              href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              target="_blank"
              rel="noopener noreferrer"
            >
              Learning
            </a>{" "}
            center.
          </p>
        </div>
        <div className={styles.ctas}>
          <a
            className={styles.primary}
            href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              className={styles.logo}
              src="/vercel.svg"
              alt="Vercel logomark"
              width={16}
              height={14}
            />
            Deploy Now
          </a>
          <a
            className={styles.secondary}
            href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            Documentation
          </a>
        </div>
      </main>
    </div> */
}
