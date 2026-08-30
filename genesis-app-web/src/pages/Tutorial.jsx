import React, { useState } from "react";
import { useTutorial } from "../hooks/useTutorial";
import TutorialMedia from "../components/tutorial/TutorialMedia";

function Tutorial() {
  const { sections } = useTutorial();
  const [activeSectionId, setActiveSectionId] = useState(sections[0]?.id ?? null);
  const [activeSubitemId, setActiveSubitemId] = useState(null);

  const activeSection =
    sections.find((section) => section.id === activeSectionId) ?? sections[0];

  if (!activeSection) return null;

  const activeSubitem = activeSection.subitems
    ? activeSection.subitems.find((sub) => sub.id === activeSubitemId) ??
      activeSection.subitems[0]
    : null;

  const activeSteps = activeSubitem ? activeSubitem.steps : activeSection.steps;
  const activeTitle = activeSubitem ? activeSubitem.label : activeSection.label;

  const handleSelectSection = (section) => {
    setActiveSectionId(section.id);
    setActiveSubitemId(section.subitems ? section.subitems[0].id : null);
  };

  const handleSelectSubitem = (section, subitem) => {
    setActiveSectionId(section.id);
    setActiveSubitemId(subitem.id);
  };

  return (
    <div className="row g-4">
      {/* Navegación de secciones */}
      <div className="col-lg-3 col-12">
        <div className="tutorial-nav-sticky">
          <div className="nav nav-pills flex-column gap-1">
            {sections.map((section) => (
              <div key={section.id}>
                <button
                  type="button"
                  className={`nav-link text-start w-100${
                    section.id === activeSection.id && !activeSubitem ? " active" : ""
                  }`}
                  onClick={() => handleSelectSection(section)}
                >
                  {section.label}
                </button>

                {section.subitems && section.id === activeSection.id && (
                  <div className="nav flex-column gap-1 ms-3 mt-1 tutorial-tree">
                    {section.subitems.map((sub) => (
                      <button
                        key={sub.id}
                        type="button"
                        className={`nav-link text-start py-1 small${
                          sub.id === activeSubitem?.id ? " active" : ""
                        }`}
                        onClick={() => handleSelectSubitem(section, sub)}
                      >
                        {sub.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Contenido de la sección/sub-item activo */}
      <div className="col-lg-9 col-12">
        <div className="card shadow-sm p-4">
          {activeSubitem && (
            <div className="text-uppercase text-muted small mb-1">
              {activeSection.label}
            </div>
          )}
          <h3 className="mb-4">{activeTitle}</h3>

          {activeSteps.map((step, idx) => (
            <React.Fragment key={idx}>
              <div className="row align-items-center g-4 mb-5">
                <div className={`col-md-6${idx % 2 === 1 ? " order-md-2" : ""}`}>
                  <h4>{step.title}</h4>
                  <p
                    className="text-muted tutorial-step-text"
                    dangerouslySetInnerHTML={{ __html: step.text }}
                  />
                </div>
                <div className={`col-md-6${idx % 2 === 1 ? " order-md-1" : ""}`}>
                  <TutorialMedia media={step.media} />
                </div>
              </div>
              {idx < activeSteps.length - 1 && <hr className="my-4" />}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Tutorial;
