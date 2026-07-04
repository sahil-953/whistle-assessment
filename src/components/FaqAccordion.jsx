import { useState } from "react";
import { FiPlus, FiMinus } from "react-icons/fi";
import "./FaqAccordion.css";
import faqData from "../data/faqData";

const FaqAccordion = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleAccordion = (index) => {
    if (activeIndex === index) {
      setActiveIndex(null);
    } else {
      setActiveIndex(index);
    }
  };

  return (
    <section className="faq-section">
      <div className="faq-container">
        <h2 className="faq-title">
          <span>Got Questions?</span> We've got answers
        </h2>

        <div className="faq-list">
          {faqData.map((item, index) => (
            <div
              className={`faq-item ${
                activeIndex === index ? "active" : ""
              }`}
              key={item.id}
            >
              <button
                className="faq-question"
                onClick={() => toggleAccordion(index)}
              >
                <span>{item.question}</span>

                <span className="faq-icon">
                  {activeIndex === index ? (
                    <FiMinus />
                  ) : (
                    <FiPlus />
                  )}
                </span>
              </button>

              <div
                className={`faq-answer ${
                  activeIndex === index ? "show" : ""
                }`}
              >
                <p>{item.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FaqAccordion;