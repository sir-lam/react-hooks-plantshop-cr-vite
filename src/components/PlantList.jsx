import React from "react";
import PlantCard from "./PlantCard";

function PlantList({plant_prop}) {
  return (
    <ul className="cards">
      {plant_prop.map((plant) => (
      <PlantCard key={plant.id} plant={plant} />
    ))}</ul>
  );
}

export default PlantList;
