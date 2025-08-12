import React, { useState } from 'react';

interface AccordionProps {
  sections: Array<{ title: string; content: React.ReactNode }>;
}

const Accordion: React.FC<AccordionProps> = ({ sections }) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const handleToggle = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="accordion">
      {sections.map((section, index) => (
        <div key={index} className="accordion-section">
          <button
            className="accordion-header"
            onClick={() => handleToggle(index)}
            aria-expanded={activeIndex === index}
          >
            {section.title}
          </button>
          {activeIndex === index && (
            <div className="accordion-content">
              {section.content}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default Accordion;
