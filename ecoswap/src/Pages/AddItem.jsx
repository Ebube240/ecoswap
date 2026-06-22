import React, { useState } from "react";
import { addItem } from "../Services/ItemService";
import { useAuth } from "../Authentication/Authcontext";
import "./AddItem.css";

// form for adding items
const AddItem = () => {
  const { currentUser } = useAuth();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Electronics");
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [price, setPrice] = useState("");




  // handles form sub 
  const handleSubmit = async (e) => {
    e.preventDefault();

    // user must be logged in
    if (!currentUser) {
      alert("You must be logged in to add an item.");
      return;
    }

    setLoading(true);


    // Add item using the ItemService helper
    try {
      await addItem({
        title,
        description,
        category,
        createdBy: currentUser.uid,
        price: Number(price)
      }, image);

      // Reset form fields on success
      setTitle("");
      setDescription("");
      setCategory("Electronics");
      setImage(null);
      setPrice("");

      alert("Item added successfully!");
    } catch (error) {
      console.error(error);
      alert("Failed to add item.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-item-container">
      <form className="add-item-card" onSubmit={handleSubmit}>
        <h2>Add New Item</h2>
        <p>Start Sharing Old Items Today.</p>

        <label>Title</label>
        <input
          type="text"
          placeholder="Item name"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <label>Description</label>
        <textarea
          placeholder="Describe the item"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        <label>Category</label>
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="Electronics">Electronics</option>
          <option value="Clothing">Clothing</option>
          <option value="Furniture">Furniture</option>
        </select>

        <label>Image</label>
        <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])} />
        
        <label>Price</label>
        <input
          type="number"
          placeholder="Enter price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Adding..." : "Add Item"}
        </button>
      </form>
    </div>
  );
};

export default AddItem;
