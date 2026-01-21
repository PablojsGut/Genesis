// src/components/ToggleSwitch.jsx
import React from "react";

const ToggleSwitch = ({ checked, onChange, labelOn = "Sí", labelOff = "No" }) => {
  return (
    <label className="toggle-switch">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
      <span className="slider">
        <span className="label on">{labelOn}</span>
        <span className="label off">{labelOff}</span>
      </span>
    </label>
  );
};

export default ToggleSwitch;
