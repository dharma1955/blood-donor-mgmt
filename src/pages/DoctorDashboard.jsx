import { useState } from "react";
import "../styles/DoctorDashboard.css";

function DoctorDashboard() {
  const [activeSection, setActiveSection] = useState("profile");
  const [selectedBlood, setSelectedBlood] = useState("");

  // Dummy donors
  const donors = [
    { id: 1, name: "Ravi Kumar", age: 24, bloodType: "A+" },
    { id: 2, name: "Sita Sharma", age: 30, bloodType: "O+" },
    { id: 3, name: "Arjun Reddy", age: 27, bloodType: "B+" },
    { id: 4, name: "Meena Das", age: 22, bloodType: "A+" },
  ];

  const filteredDonors = selectedBlood
    ? donors.filter((donor) => donor.bloodType === selectedBlood)
    : donors;

  return (
    <div className="dashboard-container">

      {/* Sidebar */}
      <div className="sidebar">
        <h3>Doctor Panel</h3>

        <ul>
          <li onClick={() => setActiveSection("profile")}>Profile</li>
          <li onClick={() => setActiveSection("history")}>History</li>
          <li onClick={() => setActiveSection("create")}>Create Request</li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="main-content">

        {/* PROFILE SECTION */}
        {activeSection === "profile" && (
          <div className="profile-section">
            <h2>👤 Doctor Profile</h2>

            <img
              src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
              alt="doctor"
              className="profile-img"
            />

            <p><strong>Name:</strong> Dr. Rajesh Kumar</p>
            <p><strong>Email:</strong> doctor@email.com</p>
            <p><strong>Hospital:</strong> City Hospital</p>
          </div>
        )}

        {/* HISTORY SECTION */}
        {activeSection === "history" && (
          <div>
            <h2>📜 Accepted Donors History</h2>

            <table className="history-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Blood Type</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Ravi Kumar</td>
                  <td>A+</td>
                  <td>Accepted</td>
                </tr>
                <tr>
                  <td>Sita Sharma</td>
                  <td>O+</td>
                  <td>Accepted</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {/* CREATE REQUEST SECTION */}
        {activeSection === "create" && (
          <div>
            <h2>🩸 Create New Request</h2>

            <div className="filter-section">
              <label>Filter by Blood Group:</label>
              <select
                value={selectedBlood}
                onChange={(e) => setSelectedBlood(e.target.value)}
              >
                <option value="">All</option>
                <option value="A+">A+</option>
                <option value="B+">B+</option>
                <option value="O+">O+</option>
              </select>
            </div>

            <table className="donor-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Age</th>
                  <th>Blood Type</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredDonors.map((donor) => (
                  <tr key={donor.id}>
                    <td>{donor.name}</td>
                    <td>{donor.age}</td>
                    <td>{donor.bloodType}</td>
                    <td>
                      <button className="request-btn">
                        Send Request
                      </button>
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

export default DoctorDashboard;