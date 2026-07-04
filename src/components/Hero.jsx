import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-wrapper">

        <div className="hero-content">
          <h1>Invisible Aligners for a dream smile</h1>

          <p>
            Book a Scan and avail a free
            <br />
            Orthodontist Consult <span>worth ₹1500</span>
          </p>
        </div>

        <div className="hero-image">
          <img src="/assets/ai.png" alt="Invisible Aligners" />
        </div>

      </div>
    </section>
  );
};

export default Hero;