import React from 'react';
import { Link } from 'react-router-dom';

export default function Header({ onLogout }) {
  const username = localStorage.getItem('username');
  return (
    <header className="app-header">
      <div className="header-container">
        <Link to="/" className="logo-button">
          🏠 Главная
        </Link>

        <nav>
          <Link to="/search">🔍 Поиск</Link>
          <Link to={`/profile/${username}`} className="profile-button">
           👤 Мой профиль
          </Link>
          <button onClick={onLogout} className="logout-button">
            Выйти
          </button>
        </nav>
      </div>
    </header>
  );
}