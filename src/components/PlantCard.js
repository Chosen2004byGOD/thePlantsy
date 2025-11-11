import React, { useState } from "react";

function PlantCard({ plant, updatePlantPrice, deletePlant }) {
  // PHASE 2 - Feature 3: Track sold out status (frontend only)
  const [inStock, setInStock] = useState(true);

  // PHASE 3 - Feature 5: State for editing price
  const [isEditing, setIsEditing] = useState(false);
  const [newPrice, setNewPrice] = useState(plant.price);

  // Toggle sold out status
  function handleToggleStock() {
    setInStock(!inStock);
  }

  // PHASE 3 - Feature 5: Handle price update
  function handlePriceUpdate(e) {
    e.preventDefault();
    updatePlantPrice(plant.id, parseFloat(newPrice));
    setIsEditing(false);
  }

  // PHASE 3 - Feature 6: Handle delete
  function handleDelete() {
    if (window.confirm(`Are you sure you want to delete ${plant.name}?`)) {
      deletePlant(plant.id);
    }
  }

  return (
    <li className="card" data-testid="plant-item">
      <img src={plant.image} alt={plant.name} />
      <h4>{plant.name}</h4>

      {/* Display price or edit form */}
      {isEditing ? (
        <form onSubmit={handlePriceUpdate} style={{ marginBottom: "10px" }}>
          <input
            type="number"
            step="0.01"
            value={newPrice}
            onChange={(e) => setNewPrice(e.target.value)}
            style={{ width: "80px", marginRight: "5px" }}
          />
          <button type="submit">Save</button>
          <button type="button" onClick={() => setIsEditing(false)}>
            Cancel
          </button>
        </form>
      ) : (
        <>
          <p>Price: {plant.price}</p>
          <button
            onClick={() => setIsEditing(true)}
            style={{ marginBottom: "10px", fontSize: "12px" }}
          >
            Edit Price
          </button>
        </>
      )}

      {/* PHASE 2 - Feature 3: Stock toggle button */}
      {inStock ? (
        <button className="primary" onClick={handleToggleStock}>
          In Stock
        </button>
      ) : (
        <button onClick={handleToggleStock}>Out of Stock</button>
      )}

      {/* PHASE 3 - Feature 6: Delete button - Only show if functions are passed */}
      {deletePlant && (
        <button
          onClick={handleDelete}
          style={{
            marginTop: "10px",
            backgroundColor: "#dc3545",
            color: "white",
          }}
        >
          Delete Plant
        </button>
      )}
    </li>
  );
}

export default PlantCard;
