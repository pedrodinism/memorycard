import { Card } from "./card";

export function CardList({ images, handleClick }) {
  console.log(images);

  function onCardClick(id) {
    handleClick(id);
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
