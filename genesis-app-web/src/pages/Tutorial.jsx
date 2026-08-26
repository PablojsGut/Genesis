import React, { useState } from "react";
import { useTutorial } from "../hooks/useTutorial";
import TutorialMedia from "../components/tutorial/TutorialMedia";

function Tutorial() {
  const { sections } = useTutorial();
  const [activeSectionId, setActiveSectionId] = useState(sections[0]?.id ?? null);

  const activeSection =
    sections.find((section) => section.id === activeSectionId) ?? sections[0];

  if (!activeSection) return null;

  return (
    <div className="row g-4">
      {/* Navegación de secciones */}
      <div className="col-lg-3 col-12">
        <div className="tutorial-nav-sticky">
          <div className="nav nav-pills flex-column gap-1">
            {sections.map((section) => (
              <button
                key={section.id}
                type="button"
                className={`nav-link text-start${
                  section.id === activeSection.id ? " active" : ""
                }`}
                onClick={() => setActiveSectionId(section.id)}
              >
                {section.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Contenido de la sección activa */}
      <div className="col-lg-9 col-12">
        <div className="card shadow-sm p-4">
          <h3 className="mb-4">{activeSection.label}</h3>

          {activeSection.steps.map((step, idx) => (
            <React.Fragment key={idx}>
              <div className="row align-items-center g-4 mb-5">
                <div className={`col-md-6${idx % 2 === 1 ? " order-md-2" : ""}`}>
                  <h4>{step.title}</h4>
                  <p className="text-muted">{step.text}</p>
                </div>
                <div className={`col-md-6${idx % 2 === 1 ? " order-md-1" : ""}`}>
                  <TutorialMedia media={step.media} />
                </div>
              </div>
              {idx < activeSection.steps.length - 1 && <hr className="my-4" />}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Tutorial;
