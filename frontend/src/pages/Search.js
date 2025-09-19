import React, { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

export default function Search() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (query.length < 2) return;

    try {
      const res = await axios.get(`http://localhost:3000/users/search?q=${query}`);
      setResults(res.data);
    } catch (error) {
      console.error('Ошибка поиска');
    }
  };

  return (
    <div className="search-page">
      <h2>Поиск пользователей</h2>
      <form onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Имя пользователя или email"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit">🔍 Найти</button>
      </form>

      <div className="results">
        {results.length === 0 ? (
          <p>Нет результатов</p>
        ) : (
          results.map((user) => (
            <div key={user._id} className="user-result">
              <Link to={`/profile/${user.username}`}>
                👤 {user.username} ({user.email})
              </Link>
            </div>
          ))
        )}
      </div>
    </div>
  );
}