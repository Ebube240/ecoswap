// Item details page: fetch item by id and render details
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getItemById } from "../Services/ItemService";
import "./ItemDetails.css";

const ItemDetails = () => {
  // read id from route parameters
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);

  // get item details if id changed
  useEffect(() => {
    const fetchItem = async () => {
      try {
        const data = await getItemById(id);
        setItem(data);
      } catch (error) {
        console.error("Error fetching item:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchItem();
  }, [id]);

  if (loading) {
    return <p className="item-loading">Loading item...</p>;
  }

  if (!item) {
    return <p className="item-not-found">Item not found.</p>;
  }

  return (
    <div className="item-details-container">
      <div className="item-details-card">
        {item.imageUrl && (
          <img
            src={item.imageUrl}
            alt={item.title}
            className="item-details-image"
          />
        )}

        <div className="item-details-content">
          <h1>{item.title}</h1>
          <p className="item-details-description">{item.description}</p>

          <span className="item-details-category">
            {item.category}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ItemDetails;
