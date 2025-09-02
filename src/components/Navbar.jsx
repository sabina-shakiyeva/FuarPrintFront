// src/components/Navbar.jsx
import React, { useState } from 'react';
import './Navbar.css';
import logo from '../assets/logo.png'; 
import { Link } from 'react-scroll';


export default function Navbar() {
  const [active, setActive] = useState(false);

  const toggleMenu = () => {
    setActive(!active);
  };

  return (
    <header className={active ? 'active' : ''}>
      <a href="/">
        <img id="logo" src={logo} alt="Fuar Print Loqosu" />
      </a>
      <div className="menuToggle" onClick={toggleMenu}></div>
      <nav>
        <ul>
          <li><a href="/">Ana Səhifə</a></li>
          <li>
            <a href="#">Xidmətlərimiz<i className="ri-arrow-down-s-line dropdown__arrow"></i></a>
            <ul>
              <li><a href="#">Poliqrafiya</a></li>
              <li><a href="#">Mətbəə</a></li>
              <li>
                <a href="#">Reklam<i className="ri-arrow-down-s-line dropdown__arrow"></i></a>
                <ul>
                  <li><a href="#">Reklam lövhələri</a></li>
                  <li><a href="#">Vinil</a></li>
                  <li><a href="#">Banner</a></li>
                  <li><a href="#">Roll up</a></li>
                  <li><a href="#">Məlumat lövhələri</a></li>
                </ul>
              </li>
            </ul>
          </li>
          <li>
            <a href="#">Haqqımızda<i className="ri-arrow-down-s-line dropdown__arrow"></i></a>
            <ul>
              <li><a href="#">Məlumat</a></li>
              <li><a href="#">Qalereya</a></li>
              <li><a href="#">Vakansiya</a></li>
              <li><a href="#">Xəbərlər</a></li>
            </ul>
          </li>
          <li><a href="#">Yeniliklər</a></li>
          <li><a href="#">Bizimlə əlaqə</a></li>
        </ul>
      </nav>
    </header>
  );
}
