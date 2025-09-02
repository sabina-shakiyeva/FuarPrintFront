import React from 'react';
import './Footer.css';
import logo from '../assets/fuarprint_logo.png';
import { FaPhone, FaEnvelope, FaInstagram, FaMapMarkerAlt, FaWhatsapp } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-left">
        <img src={logo} alt="Fuar Print Logo" className="footer-logo" />
      </div>
      <div className="footer-right">
        <p><FaPhone /> <a href="tel:+994501234567">+994 50 378 00 60</a></p>
        <p><FaWhatsapp /> <a href="https://wa.me/994503780060" target="_blank" rel="noopener noreferrer">WhatsApp</a></p>
        <p><FaEnvelope /> <a href="mailto:info@fuarprint.az">fuarprint@gmail.com</a></p>
        <p><FaInstagram /> <a href="https://instagram.com/fuarprint" target="_blank" rel="noopener noreferrer">Instagram</a></p>
        <p><FaMapMarkerAlt /> Bakı şəhəri, Azərbaycan</p>
      </div>
    </footer>
  );
}
