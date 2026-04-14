import { useEffect, useState } from "react";
import axios from "axios";
import "./adminSupport.css";

export default function AdminSupport() {
  const [messages, setMessages] = useState([]);

  const user = JSON.parse(localStorage.getItem("user")) || {};

  useEffect(() => {
    if (user?.email === "kanavverma6091@gmail.com"){
      fetchMessages();
    }
  }, []);

  // ✅ Fetch all messages
  const fetchMessages = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/contact",
        {
          headers:{
            "admin-email":user?.email
          }
        }
      );
      setMessages(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // ✅ Delete message
  const deleteMessage = async (id) => {
    try {
      await axios.delete(
        `http://localhost:5000/api/contact/${id}`,
        {
          headers:{
            "admin-email":user.email
          }
        }
      );
      fetchMessages();
    } catch (err) {
      console.log(err);
    }
  };

  // ✅ Resolve message
  const markResolved = async (id) => {
    try {
      await axios.patch(
        `http://localhost:5000/api/contact/${id}`,
        {
          headers:{
            "admin-email":user.email
          }
        }
      );
      fetchMessages();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="admin-support-page">
      <div className="admin-header">
        <h1>Support Dashboard</h1>
        <p>Customer concierge inquiries</p>
      </div>

      <div className="messages-table">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Message</th>
              <th>Status</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {messages.map((msg) => (
              <tr key={msg._id}>
                <td>{msg.name}</td>
                <td>{msg.email}</td>
                <td>{msg.phone}</td>
                <td>{msg.message}</td>
                <td>{msg.status}</td>
                <td>
                  {new Date(msg.createdAt).toLocaleDateString()}
                </td>

                <td className="action-buttons">
                  <button
                    className="resolve-btn"
                    onClick={() => markResolved(msg._id)}
                  >
                    Resolve
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => deleteMessage(msg._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}