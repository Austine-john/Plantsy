import  { useState } from "react";
import "./NewPlantForm.css";

function NewPlantForm({ onAddPlant }) {
  const [form, setForm] = useState({ name: "", image: "", price: "" });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();

    fetch("http://localhost:6001/plants", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.name,
        image: form.image,
        price: parseFloat(form.price),
        soldOut: false,
      }),
    })
      .then((res) => res.json())
      .then((newPlant) => onAddPlant(newPlant));

    setForm({ name: "", image: "", price: "" });
  }

  return (
    <form className="new-plant-form"   onSubmit={handleSubmit}>
      <input
        name="name"
        placeholder="Plant name"
        value={form.name}
        onChange={handleChange}
      />
      <input
        name="image"
        placeholder="Image URL"
        value={form.image}
        onChange={handleChange}
      />
      <input
        name="price"
        placeholder="Price"
        value={form.price}
        onChange={handleChange}
      />
      <button type="submit">Add Plant</button>
    </form>
  );
}

export default NewPlantForm;
