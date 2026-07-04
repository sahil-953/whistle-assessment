import { FiChevronDown } from "react-icons/fi";
import "./ClinicBanner.css";

const ClinicBanner = () => {
  const handleFindClinic = () => {
    console.log("Find Clinic clicked");
  };

  return (
    <section className="clinic-section">
      <div className="clinic-banner">
        <div className="clinic-content">
          <h2>
            Book a Free 3D Teeth Scan and Orthodontist Consult in a
            <br className="desktop-break" />
            Clove Dental Clinic near you.
          </h2>
        </div>

        <div className="clinic-action">
          <div className="clove-logo">
            <span className="clove-text">clove:)</span>
            <span className="dental-text">DENTAL</span>
          </div>

          <button
            type="button"
            className="find-clinic-btn"
            onClick={handleFindClinic}
          >
            Find Clinic
            <FiChevronDown className="clinic-arrow" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default ClinicBanner;