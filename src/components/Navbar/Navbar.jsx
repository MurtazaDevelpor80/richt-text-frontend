import React from 'react';
import './Navbar.css';

const Navbar = ({ setCurrentPage, currentPage }) => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <h1 className="navbar-logo">AI Product Admin</h1>
        <ul className="navbar-menu">
          <li className="navbar-item">
            <button
              className={`navbar-link ${currentPage === 'dashboard' ? 'active' : ''}`}
              onClick={() => setCurrentPage('dashboard')}
            >
              Dashboard
            </button>
          </li>
          <li className="navbar-item">
            <button
              className={`navbar-link ${currentPage === 'create' ? 'active' : ''}`}
              onClick={() => setCurrentPage('create')}
            >
              Create Product
            </button>
          </li>
          <li className="navbar-item">
            <button
              className={`navbar-link ${currentPage === 'policies' ? 'active' : ''}`}
              onClick={() => setCurrentPage('policies')}
            >
              Policies
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
