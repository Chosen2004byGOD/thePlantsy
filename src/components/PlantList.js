import React from "react";
import PlantCard from "./PlantCard";

function PlantList({ plants, updatePlantPrice, deletePlant }) {
  // PHASE 2 - Feature 1: Display all plants (or filtered plants)
  return (
    <ul className="cards">
      {plants.map((plant) => (
        <PlantCard
          key={plant.id}
          plant={plant}
          updatePlantPrice={updatePlantPrice}
          deletePlant={deletePlant}
        />
      ))}
    </ul>
  );
}

export default PlantList;
