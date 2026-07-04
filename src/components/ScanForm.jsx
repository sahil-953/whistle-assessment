import { useState } from "react";
import "./ScanForm.css";

const ScanForm = () => {
  const [teethIssue, setTeethIssue] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    consent: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const submissionData = {
      teethIssue,
      ...formData,
    };

    console.log("Form Data:", submissionData);
  };

  return (
    <section className="scan-section">
      <div className="scan-container">
        <h2>Do you have Teeth Gaps or Crooked Teeth?</h2>

        <div className="scan-radio-group">
          <label className="scan-radio">
            <input
              type="radio"
              name="teethIssue"
              value="yes"
              checked={teethIssue === "yes"}
              onChange={(e) => setTeethIssue(e.target.value)}
            />
            <span className="custom-radio"></span>
            <span>Yes</span>
          </label>

          <label className="scan-radio">
            <input
              type="radio"
              name="teethIssue"
              value="no"
              checked={teethIssue === "no"}
              onChange={(e) => setTeethIssue(e.target.value)}
            />
            <span className="custom-radio"></span>
            <span>No</span>
          </label>
        </div>

        <form className="scan-form" onSubmit={handleSubmit}>
          <div className="scan-fields">
            <div className="scan-input-group">
              <label htmlFor="name">
                Full Name<span>*</span>
              </label>

              <input
                id="name"
                type="text"
                name="name"
                placeholder="Ajay Kumar"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="scan-input-group phone-group">
              <input
                id="phone"
                type="tel"
                name="phone"
                placeholder="+91  Mobile number*"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="scan-submit-btn">
              Book a Free Scan
            </button>
          </div>

          <label className="consent-row">
            <input
              type="checkbox"
              name="consent"
              checked={formData.consent}
              onChange={handleChange}
            />

            <span className="custom-checkbox"></span>

            <span className="consent-text">
              I hereby consent to receive calls / messages from Whistle and
              its partners and override DND settings.
            </span>
          </label>
        </form>
      </div>
    </section>
  );
};

export default ScanForm;