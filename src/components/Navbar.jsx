import { useEffect, useState } from "react";
import { FiPhoneCall } from "react-icons/fi";
import "./Navbar.css";

const Navbar = () => {
  const [showNumber, setShowNumber] = useState(false);

  useEffect(() => {
    const openTimer = setTimeout(() => {
      setShowNumber(true);
    }, 2000);

    const interval = setInterval(() => {
      setShowNumber((prev) => !prev);
    }, 5000);

    return () => {
      clearTimeout(openTimer);
      clearInterval(interval);
    };
  }, []);

  return (
    <header className="navbar">
      <div className="container navbar-container">
        <div className="logo">
          <img src="/assets/logo.png" alt="Whistle Logo" />
        </div>

        <a
          href="tel:01169328350"
          className={`call-btn ${showNumber ? "expand" : ""}`}
        >
          <FiPhoneCall
            className={`phone-icon ${!showNumber ? "shake" : ""}`}
          />

          <span>01169328350</span>
        </a>
      </div>
    </header>
  );
};

export default Navbar;

