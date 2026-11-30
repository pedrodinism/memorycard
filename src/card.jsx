import "./card.css";

export function Card({ record }) {
  return (
    <div className="card">
      <div className="card-image">
        <img src={record.url} alt="pokemon" />
      </div>
      <div className="card-name">{record.name}</div>
    </div>
  );
}
