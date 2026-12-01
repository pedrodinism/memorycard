import { Card } from "./card";

export function CardList({ images, handleClick, isLoading, hasError }) {
  if (hasError) {
    return <p>There was an error loading the data...</p>;
  }

  if (isLoading) {
    return <p>Loading...</p>;
  }

  return (
    <div className="card-list">
      {images.map((record) => {
        return (
          <div key={record.id} onClick={() => handleClick(record.id)}>
            <Card record={record} />
          </div>
        );
      })}
    </div>
  );
}
