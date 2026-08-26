import React from "react";

const TutorialMedia = ({ media }) => {
  if (media?.type === "youtube" && media.videoId) {
    return (
      <div className="ratio ratio-16x9">
        <iframe
          src={`https://www.youtube.com/embed/${media.videoId}`}
          title="Video tutorial"
          allowFullScreen
        />
      </div>
    );
  }

  if ((media?.type === "gif" || media?.type === "image") && media.src) {
    return (
      <img
        src={import.meta.env.BASE_URL + media.src.replace(/^\//, "")}
        alt=""
        className="img-fluid rounded shadow-sm"
      />
    );
  }

  return (
    <div className="ratio ratio-16x9 tutorial-placeholder bg-light border rounded d-flex align-items-center justify-content-center text-muted">
      <span>
        <i className="bi bi-camera-video me-2"></i>
        Contenido próximamente
      </span>
    </div>
  );
};

export default TutorialMedia;
