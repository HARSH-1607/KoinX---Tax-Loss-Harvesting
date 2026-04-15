import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="app-header">
      <div className="header-content">
        <h1 className="logo-text">
          <span className="logo-primary">Koin</span>
          <span className="logo-secondary">X</span>
        </h1>
        <div className="user-profile">
          <div className="avatar"></div>
        </div>
      </div>
    </header>
  );
};

export default Header;
