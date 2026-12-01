import { Card } from "./card";

export function CardList({ images, handleClick }) {
  console.log(images);

  function onCardClick(id) {
    handleClick(id);
  }

  if (images.length === 0) {
    return <p>There was an error loading the data...</p>;
  }

  return (
    <div className="card-list">
      {images.map((record) => {
        return (
          <div key={record.id} onClick={() => onCardClick(record.id)}>
            <Card record={record} />
          </div>
        );
      })}
    </div>
  );
}
