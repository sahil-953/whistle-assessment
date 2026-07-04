import "./PricingStrip.css";

const PricingStrip = () => {
  return (
    <section className="pricing-strip">
      <p>
        Starting at <span className="old-price">₹69,999</span>
        <span className="new-price"> ₹49,999</span>.
        Hurry! Offer ends soon.
      </p>
    </section>
  );
};

export default PricingStrip;