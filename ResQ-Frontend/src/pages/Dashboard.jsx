import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, query, orderBy, onSnapshot } from "firebase/firestore";
import { CSVLink } from "react-csv";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable"; // ✅ Correct Import

const Dashboard = () => {
  const [alerts, setAlerts] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const q = query(collection(db, "alerts"), orderBy("timestamp", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const alertsData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setAlerts(alertsData);
    });
    return () => unsubscribe();
  }, []);

  // Filtered alerts based on search input
  const filteredAlerts = alerts.filter(
    (alert) =>
      alert.name?.toLowerCase().includes(search.toLowerCase()) ||
      alert.email?.toLowerCase().includes(search.toLowerCase())
  );

  // ✅ Export to PDF - Fully Fixed!
  const exportPDF = () => {
    const doc = new jsPDF();
    doc.text(" ResQ Emergency Alerts", 14, 10);

    autoTable(doc, {
      startY: 20,
      head: [["Name", "Email", "Mobile", "Timestamp", "Location"]],
      body: alerts.map((alert) => [
        alert.name || "Anonymous",
        alert.email || "No Email",
        alert.mobile || "No Mobile",
        alert.timestamp?.toDate()?.toLocaleString() || "No Timestamp",
        alert.location || "No Location",
      ]),
      styles: { fontSize: 10 },
      theme: "striped",
    });

    doc.save("ResQ_Alerts.pdf");
  };

  return (
    <div className="container mt-4">
      <h2 className="fw-bold text-center">🚨 Emergency Alerts Dashboard</h2>

      {/* Search Bar */}
      <input
        type="text"
        className="form-control mb-3"
        placeholder="Search by Name or Email..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Export Buttons */}
      <div className="d-flex justify-content-between mb-3">
        <button className="btn btn-danger" onClick={exportPDF}>
          📄 Export as PDF
        </button>
        <CSVLink
          data={alerts.map((alert) => ({
            Name: alert.name || "Anonymous",
            Email: alert.email || "No Email",
            Mobile: alert.mobile || "No Mobile",
            Timestamp:
              alert.timestamp?.toDate()?.toLocaleString() || "No Timestamp",
            Location: alert.location || "No Location",
          }))}
          filename="ResQ_Alerts.csv"
          className="btn btn-success"
        >
          📊 Export as CSV
        </CSVLink>
      </div>

      {/* Alerts Table */}
      <div className="table-responsive">
        <table className="table table-striped table-bordered">
          <thead className="table-dark text-center">
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Mobile</th>
              <th>Emergency Contact</th>
              <th>Time</th>
              <th>Location</th>
            </tr>
          </thead>
          <tbody className="text-center">
            {filteredAlerts.map((alert) => (
              <tr key={alert.id}>
                <td>{alert.name || "Anonymous"}</td>
                <td>{alert.email || "No Email"}</td>
                <td>{alert.mobile || "No Mobile"}</td>
                <td>{alert.emergency_contact || "No Emergency Contact"}</td>
                <td>
                  {alert.timestamp?.toDate()?.toLocaleString() ||
                    "No Timestamp"}
                </td>
                <td>{alert.location || "No Location"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;
