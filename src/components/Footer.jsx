import { FaPhoneAlt } from "react-icons/fa";
import "./Footer.css";
import {
  FaInstagram,
  FaFacebookF,
  FaXTwitter,
} from "react-icons/fa6";
import { MdEmail } from "react-icons/md";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

    
        <div className="footer-column">
          <h3>Quick Links</h3>

          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/">Book a Free Scan</a></li>
            <li><a href="/">How it Works</a></li>
            <li><a href="/">Range of Aligners</a></li>
            <li><a href="/">Aligners vs Braces</a></li>
            <li><a href="/">FAQs</a></li>
          </ul>
        </div>

     

        <div className="footer-column">
          <h3>Get in Touch Now!</h3>

          <div className="contact-item">
            <FaPhoneAlt />
            <a href="tel:01169328350">
              011-6932-8350
            </a>
          </div>

          <div className="contact-item">
            <MdEmail />
            <a href="mailto:support@whistle.in">
              support@whistle.in
            </a>
          </div>
        </div>

  

        <div className="footer-column">
          <h3>Follow us on</h3>

          <div className="social-icons">
            <a href="/">
              <FaInstagram />
            </a>

            <a href="/">
              <FaFacebookF />
            </a>

            <a href="/">
              <FaXTwitter />
            </a>
          </div>
        </div>

     

        <div className="footer-column">
          <a href="/" className="policy">
            Privacy Policy
          </a>

          <a href="/" className="policy">
            Terms of Service
          </a>
        </div>

      </div>
    </footer>
  );
};

export default Footer;