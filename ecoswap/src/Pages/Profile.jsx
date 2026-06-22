import React, { useEffect, useState } from "react";
import { getItemsByUser, deleteItem } from "../Services/ItemService";
import { useAuth } from "../Authentication/Authcontext";
import "./Profile.css";

const Profile = () => {
  const { currentUser } = useAuth();
  const [items, setItems] = useState([]);

  // loading items added by user
  useEffect(() => {
    const fetchMyItems = async () => {
      const data = await getItemsByUser(currentUser.uid);
      setItems(data);
    };
    fetchMyItems();
  }, [currentUser]);

  // deleting an item
  const handleDelete = async (id, imageUrl) => {
    if (!window.confirm("Delete this item?")) return;
    await deleteItem(id, imageUrl);
    setItems(items.filter(item => item.id !== id));
  };

  return (
    <div className="profile-container">
      <h2>My Items</h2>

      <div className="profile-grid">
        {items.map(item => (
          <div className="profile-card" key={item.id}>
            <img src={item.imageUrl} alt={item.title} />
            <h3>{item.title}</h3>
            <p>${item.price}</p>

            <div className="profile-actions">
              <button className="delete-btn"
                onClick={() => handleDelete(item.id, item.imageUrl)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Profile;
