import { useEffect, useState } from "react";
import { getPokemons } from "./PokemonImages";
import "./App.css";
import { shuffle } from "./utils";
import { Header } from "./header";
import { CardList } from "./cardList";
import { Counter } from "./Counter";

export function App() {
  const [clicked, setClicked] = useState([]);
  const [bestScore, setBestScore] = useState(0);
  const [imgs, setImages] = useState([]);
  const [isLoading, setIsLoading] = useState(0);
  const [hasError, setHasError] = useState(0);

  const score = clicked.length;

  function handleClick(id) {
    setImages((prev) => shuffle(prev));
    if (clicked.includes(id)) {
      restart();
      if (score > bestScore) {
        setBestScore(score);
      }
      return;
    }
    setClicked((prev) => [...prev, id]);
    if (score === imgs.length - 1) {
      setBestScore(imgs.length);
      alert("You won! Continue to play again");
      restart();
    }
  }

  function restart() {
    setClicked([]);
  }

  useEffect(() => {
    async function loadImages() {
      try {
        setIsLoading(1);
        setHasError(0);
        const src = await getPokemons();
        setImages(shuffle(src));
        setIsLoading(0);
      } catch (error) {
        setHasError(1);
        console.log(error);
      }
    }
    loadImages();
  }, []);

  return (
    <div>
      <Header />
      <Counter score={score} bestScore={bestScore} />
      <CardList
        images={imgs}
        handleClick={handleClick}
        isLoading={isLoading}
        hasError={hasError}
      />
    </div>
  );
}
