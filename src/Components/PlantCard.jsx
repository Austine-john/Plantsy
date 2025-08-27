import { useState } from "react";
import "./PlantCard.css";

function PlantCard({ plant, onUpdatePlant, onDeletePlant }) {
  const [soldOut, setSoldOut] = useState(plant.soldOut || false);
  const [editing, setEditing] = useState(false);
  const [price, setPrice] = useState(plant.price);

  // Toggle Sold Out
  function handleToggleSoldOut() {
    fetch(`http://localhost:6001/plants/${plant.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ soldOut: !soldOut }),
    })
      .then((res) => res.json())
      .then((updatedPlant) => {
        setSoldOut(!soldOut);
        onUpdatePlant(updatedPlant);
      });
  }

  // Update price
  function handlePriceUpdate(e) {
    e.preventDefault();
    fetch(`http://localhost:6001/plants/${plant.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ price: parseFloat(price) }),
    })
      .then((res) => res.json())
      .then((updatedPlant) => {
        onUpdatePlant(updatedPlant);
        setEditing(false);
      });
  }

  // Delete plant
  function handleDelete() {
    fetch(`http://localhost:6001/plants/${plant.id}`, {
      method: "DELETE",
    }).then(() => onDeletePlant(plant.id));
  }

  return (
    
    <div className="plant-card">
      {soldOut && <span className="sold-badge">SOLD OUT</span>}
      <img src={plant.image} alt={plant.name} />
      <h3>{plant.name}</h3>

      {editing ? (
        <form onSubmit={handlePriceUpdate}>
          <input
            type="number"
            step="0.01"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
          <button type="submit">Save</button>
        </form>
      ) : (
        <p>Price: ${plant.price}</p>
      )}

      <button onClick={() => setEditing(!editing)}>
        {editing ? "Cancel" : "Edit Price"}
      </button>

      <button onClick={handleToggleSoldOut}>
        {soldOut ? "Sold Out" : "In Stock"}
      </button>

      <button onClick={handleDelete}>Delete</button>
    </div>
  );
}

export default PlantCard;
