// Home page: list items, support search and category filtering
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllItems } from "../Services/ItemService";
import "./Home.css";


const Home = () => {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  // load items from Firestore on first render
  useEffect(() => {
    const fetchItems = async () => {
      try {
        const data = await getAllItems();
        setItems(data);
      } catch (error) {
        console.error("Failed to load items:", error);
      }
    };

    fetchItems();
  }, []);

  // get filtered list based on search and category
  const filteredItems = items.filter((item) => {
    const matchesSearch = item.title
      ?.toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || item.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="home-container">
      <h1 className="home-title">EcoSwap</h1>
      <p className="home-tagline">Share your old items today.</p>

      <div className="home-controls">
        <input
          type="text"
          placeholder="Search items..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="filter-select"
        >
          <option value="All">All Categories</option>
          <option value="Electronics">Electronics</option>
          <option value="Clothing">Clothing</option>
          <option value="Furniture">Furniture</option>
        </select>
      </div>

      <div className="items-grid">
        {filteredItems.length === 0 && (
          <p className="no-items">No items found.</p>
        )}

        {filteredItems.map((item) => (
          <Link
            to={`/item/${item.id}`}
            className="item-link"
            key={item.id}
          >
            <div className="item-card">
              {item.imageUrl && (
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="item-image"
                />
              )}

              <h3>{item.title}</h3>
              <p>{item.description}</p>

              <div className="item-bottom">
                <span className="item-category">{item.category}</span>

                {item.price && (
                  <span className="item-price">€{item.price}</span>
                )}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Home;
