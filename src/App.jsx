import { useEffect, useState } from "react";
import { getPokemons } from "./PokemonImages";
import "./App.css";
import { shuffle } from "./utils";
import { Header } from "./header";
import { CardList } from "./cardList";
import { Counter } from "./Counter";

export function App() {
  const [score, setScore] = useState(0);
  const [clicked, setClicked] = useState([]);
  const [bestScore, setBestScore] = useState(0);
  const [imgs, setImages] = useState([]);

  function handleClick(id) {
    setImages(shuffle(imgs));
    if (clicked.includes(id)) {
      restart();
      if (score > bestScore) {
        setBestScore(score);
      }
      return;
    }
    setClicked((prev) => [...prev, id]);
    setScore(score + 1);
    if (score === 11) {
      setBestScore(12);
      alert("You won! Continue to play again");
      restart();
    }
  }

  function restart() {
    setScore(0);
    setClicked([]);
  }

  useEffect(() => {
    async function loadImages() {
      try {
        const src = await getPokemons();
        setImages(shuffle(src));
      } catch (error) {
        alert(error);
      }
    }
    loadImages();
  }, []);

  return (
    <div>
      <Header />
      <Counter score={score} bestScore={bestScore} />
      <CardList images={imgs} handleClick={handleClick} />
    </div>
  );
}
