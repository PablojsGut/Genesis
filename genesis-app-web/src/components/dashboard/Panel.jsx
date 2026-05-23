import React from "react";

function Panel({ titulo, children }) {
  return (
    <div className="card shadow-sm h-100">
      <div className="card-header bg-white fw-semibold">{titulo}</div>
      <div className="card-body">{children}</div>
    </div>
  );
}

export default Panel;