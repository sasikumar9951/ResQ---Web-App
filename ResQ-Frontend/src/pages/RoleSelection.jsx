import React from "react";
import { Link } from "react-router-dom";


const RoleSelection = () => {
  return (
    <div className="d-flex flex-column min-vh-100">
      {/* Navbar */}
      <nav className="navbar navbar-dark bg-dark">
        <div className="container text-center">
          <span className="navbar-brand fw-bold text-danger">ResQ</span>
        </div>
      </nav>

      {/* Role Selection */}
      <div className="container text-center flex-grow-1 d-flex align-items-center justify-content-center">
        <div>
          <h2 className="fw-bold mb-4">Select Your Role</h2>
          <div className="row justify-content-center">
            <div className="col-md-5">
              <Link to="/login/admin" className="text-decoration-none">
                <div
                  className="card p-4 shadow-lg rounded border-0 text-center"
                  style={{ cursor: "pointer" }}
                >
                  <h3 className="text-dark fw-bold">👮‍♂️ Admin</h3>
                  <p className="text-muted">Manage emergency responses</p>
                </div>
              </Link>
            </div>
            <div className="col-md-5">
              <Link to="/login/public" className="text-decoration-none">
                <div
                  className="card p-4 shadow-lg rounded border-0 text-center"
                  style={{ cursor: "pointer" }}
                >
                  <h3 className="text-dark fw-bold">🆘 Public</h3>
                  <p className="text-muted">Send emergency alerts</p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-dark text-white text-center py-3 mt-auto">
        <p>
          &copy; 2025 ResQ. All rights reserved. Developed by{" "}
          <a
            style={{ color: "white", textDecoration: "none" }}
            href="https://divinecoretech.in/"
          >
            DivineCore Technologies
          </a>
        </p>
      </footer>
    </div>
  );
};

export default RoleSelection;
