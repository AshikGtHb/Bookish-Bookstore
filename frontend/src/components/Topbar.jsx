import React, { useState } from 'react';
import '../components/Topbar.css';
import { useNavigate } from 'react-router-dom';

function Topbar({category}) {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

function handleSearchButton(input) {
  if (!input.trim()) return;

  const target = category
    ? `/catalogue/${category}?query=${encodeURIComponent(input)}`
    : `/catalogue?query=${encodeURIComponent(input)}`;

  navigate(target);
}


  return (
    <div className="topbar">
      <div className="container topbar-inner">
        <div className='logo'>
          <img src="../../assets/booklogo.jpeg" alt="Book Logo" className="logo-img" />
        </div>

        <div className="searchbar">
          <div className="searchbar__icon">🔍</div>
          <input
            placeholder="Search books, authors, ISBN…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSearchButton(search);
            }}
          />
          <button
            className="searchbar__button"
            onClick={() => handleSearchButton(search)}
          >
            Search
          </button>
        </div>
      </div>
    </div>
  );
}

export default Topbar;
