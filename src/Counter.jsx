import "./Counter.css";

export function Counter({ score, bestScore }) {
  return (
    <section className="counter">
      <div className="score">
        <p>Score: {score}</p>
        <p>Best score: {bestScore}</p>
      </div>
      <div className="instructions">
        Click on the pokemons to win points, but don't click twice!
      </div>
    </section>
  );
}
