// src/components/AddSelectCircle.jsx
import React from "react";

const AddSelectCircle = ({ options = [], onSelect }) => {
  return (
    <div className="add-select-circle">
      <div className="add-select-circle__button">+</div>

      <select
        className="add-select-circle__select"
        onChange={(e) => {
          if (e.target.value) {
            onSelect(e.target.value);
            e.target.value = "";
          }
        }}
      >
        <option value=""></option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default AddSelectCircle;
