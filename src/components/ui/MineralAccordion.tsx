import { useState } from "react";

export interface MineralEntry {
  name: string;
  body: string;
}

interface MineralAccordionProps {
  minerals: MineralEntry[];
}

export default function MineralAccordion({ minerals }: MineralAccordionProps) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="accordion">
      {minerals.map((mineral, index) => {
        const isOpen = openIndex === index;
        const panelId = `mineral-panel-${index}`;
        const triggerId = `mineral-trigger-${index}`;

        return (
          <div className="accordion-item" data-open={isOpen} key={mineral.name}>
            <h3 style={{ margin: 0 }}>
              <button
                type="button"
                id={triggerId}
                className="accordion-trigger"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
              >
                {mineral.name}
                <span className="accordion-trigger__icon" aria-hidden="true" />
              </button>
            </h3>
            <div
              className="accordion-panel"
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
            >
              <div className="accordion-panel__inner">
                <p style={{ margin: 0 }}>{mineral.body}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
