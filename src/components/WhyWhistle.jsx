import "./WhyWhistle.css";

const features = [
  {
    id: 1,
    image: "/assets/why1.png",
    title: "Custom-made & invisible",
    description:
      "Tailored for your teeth and smile with a clear, discreet appearance.",
  },
  {
    id: 2,
    image: "/assets/why2.png",
    title: "Predictable results",
    description:
      "Advanced 3D modeling and AI technology for precise planning and predictable results.",
  },
  {
    id: 3,
    image: "/assets/why3.png",
    title: "Partnership with Clove Dental",
    description:
      "Led by highly experienced Orthodontists of Clove Dental and Whistle that have corrected over 2 lakh smiles.",
  },
  {
    id: 4,
    image: "/assets/why4.png",
    title: "Unlimited Aligners",
    description:
      "Unlimited aligners and doctor consultations at no extra cost.",
  },
];

const WhyWhistle = () => {
  return (
    <section className="why-whistle">

      <div className="container">

        <h2>Why Whistle?</h2>

        <div className="why-grid">

          {features.map((item) => (
            <div className="why-card" key={item.id}>

              <div className="why-image">

                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                />

              </div>

              <div className="why-content">

                <h3>{item.title}</h3>

                <p>{item.description}</p>

              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
};

export default WhyWhistle;