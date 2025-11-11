import React, { useState, useEffect } from "react";
import NewPlantForm from "./NewPlantForm";
import PlantList from "./PlantList";
import Search from "./Search";

function PlantPage() {
  // State for plants and search
  const [plants, setPlants] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  // PHASE 2 - Feature 1: Fetch all plants when component mounts
  useEffect(() => {
    fetch("http://localhost:6001/plants")
      .then((res) => res.json())
      .then((data) => setPlants(data))
      .catch((error) => console.error("Error fetching plants:", error));
  }, []);

  // PHASE 2 - Feature 2: Add new plant (POST)
  function addPlant(newPlant) {
    fetch("http://localhost:6001/plants", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newPlant),
    })
      .then((res) => res.json())
      .then((data) => {
        setPlants([...plants, data]);
      })
      .catch((error) => console.error("Error adding plant:", error));
  }

  // PHASE 3 - Feature 5: Update plant price (PATCH)
  function updatePlantPrice(id, newPrice) {
    fetch(`http://localhost:6001/plants/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ price: newPrice }),
    })
      .then((res) => res.json())
      .then((updatedPlant) => {
        const updatedPlants = plants.map((plant) =>
          plant.id === id ? updatedPlant : plant
        );
        setPlants(updatedPlants);
      })
      .catch((error) => console.error("Error updating price:", error));
  }

  // PHASE 3 - Feature 6: Delete plant (DELETE)
  function deletePlant(id) {
    fetch(`http://localhost:6001/plants/${id}`, {
      method: "DELETE",
    })
      .then((res) => res.json())
      .then(() => {
        const updatedPlants = plants.filter((plant) => plant.id !== id);
        setPlants(updatedPlants);
      })
      .catch((error) => console.error("Error deleting plant:", error));
  }

  // PHASE 2 - Feature 4: Filter plants by search term
  const displayedPlants = plants.filter((plant) =>
    plant.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <main>
      <NewPlantForm addPlant={addPlant} />
      <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <PlantList 
        plants={displayedPlants} 
        updatePlantPrice={updatePlantPrice}
        deletePlant={deletePlant}
      />
    </main>
  );
}

export default PlantPage;
