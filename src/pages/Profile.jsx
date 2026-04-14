import { useNavigate } from "react-router-dom";
import "./profile.css";
import { useState } from "react";
import Modal from "../components/UI/Modal/Modal";

export default function Profile() {

  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const orders = JSON.parse(localStorage.getItem("orders")) || [];
  const [editing, setEditing] = useState(false);
  const [newName, setNewName] = useState(user.name);
  const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="profile-page">

      <div className="profile-card">

        {/* Avatar */}
        <div className="avatar-big">
          {user.name?.charAt(0).toUpperCase()}
        </div>

        <h2>{user.name}</h2>
        <p className="email">{user.email}</p>

        <div className="divider"></div>

        <button className="edit-btn" onClick={() => setEditing(true)}>Edit Profile</button>

        <button className="wishlist-btn" onClick={() => navigate("/wishlist")}>View Wishlist</button>

        <button className="wishlist-btn" onClick={() => navigate("/orders")}>My Orders</button>

        <button className="logout-btn" onClick={logout}>
          Logout
        </button>

      </div>

      <Modal isOpen={editing} onClose={() => setEditing(false)}>

        <h3>Edit Name</h3>

        <input value={newName} onChange={(e) => setNewName(e.target.value)} />

        <button onClick={() => {
          const updateUser = { ...user, name: newName};

          localStorage.setItem("user", JSON.stringify(updateUser));

          setEditing(false);

          window.location.reload(); //refresh ui
        }}
        >
          Save
        </button> 
      </Modal>

    </div>
  );
}