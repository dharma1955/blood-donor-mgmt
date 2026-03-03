import { useState } from "react";
import "../styles/DonorDashboard.css";

function DonorDashboard() {
  const [activeSection, setActiveSection] = useState("profile");

  // Dummy request data
  const newRequests = [
    { id: 1, doctor: "Dr. Rajesh", hospital: "City Hospital", blood: "A+" },
    { id: 2, doctor: "Dr. Mehta", hospital: "Apollo Hospital", blood: "A+" },
  ];

  const history = [
    { id: 1, doctor: "Dr. Rajesh", status: "Accepted" },
    { id: 2, doctor: "Dr. Mehta", status: "Rejected" },
  ];

  return (
    <div className="dashboard-container">

      {/* Sidebar */}
      <div className="sidebar">
        <div
          className={`sidebar-item ${activeSection === "profile" ? "active" : ""}`}
          onClick={() => setActiveSection("profile")}
        >
          👤 Profile
        </div>

        <div
          className={`sidebar-item ${activeSection === "new" ? "active" : ""}`}
          onClick={() => setActiveSection("new")}
        >
          📩 New Requests
        </div>

        <div
          className={`sidebar-item ${activeSection === "history" ? "active" : ""}`}
          onClick={() => setActiveSection("history")}
        >
          📜 Past History
        </div>
      </div>

      {/* Main Content */}
      <div className="main-content">

        {/* PROFILE */}
        {activeSection === "profile" && (
          <div className="profile-section">
            <img
              src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
              alt="donor"
              className="profile-img"
            />
            <h2>Rahul Sharma</h2>
            <p>Blood Group: A+</p>
            <p>Email: rahul@email.com</p>
          </div>
        )}

        {/* NEW REQUESTS */}
        {activeSection === "new" && (
          <div>
            <h2>New Blood Requests</h2>

            <table className="request-table">
              <thead>
                <tr>
                  <th>Doctor</th>
                  <th>Hospital</th>
                  <th>Blood</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {newRequests.map((req) => (
                  <tr key={req.id}>
                    <td>{req.doctor}</td>
                    <td>{req.hospital}</td>
                    <td>{req.blood}</td>
                    <td>
                      <button className="accept-btn">Accept</button>
                      <button className="reject-btn">Reject</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* HISTORY */}
        {activeSection === "history" && (
          <div>
            <h2>Past Request History</h2>

            <table className="history-table">
              <thead>
                <tr>
                  <th>Doctor</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {history.map((item) => (
                  <tr key={item.id}>
                    <td>{item.doctor}</td>
                    <td
                      className={
                        item.status === "Accepted"
                          ? "status-accepted"
                          : "status-rejected"
                      }
                    >
                      {item.status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </div>
    </div>
  );
}

export default DonorDashboard;