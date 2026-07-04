import "./HappySmilers.css";

const cards = Array(5).fill({
  image: "/assets/happy/happy-card.png",
});

const HappySmilers = () => {
  return (
  <section className="happy-smilers">
      <div className="container">
        <h2>Happy Smilers!</h2>

        <div className="happy-image">
          <img
            src="/assets/gi.gif"
            alt="Happy Smilers"
          />
        </div>
      </div>
    </section>
  );
};

export default HappySmilers;