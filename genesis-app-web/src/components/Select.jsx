// src/components/Select.jsx
import React, { useState } from "react";

function Select({
  label = "Open this select menu",
  options = [], // Array de { value, label }
  value = "",
  onChange = () => {},
  required = false,
}) {
  const handleChange = (e) => {
    onChange(e.target.value);
  };

  return (
    <select
      className="form-select"
      aria-label={label}
      value={value}
      onChange={handleChange}
      required={required}
    >
      <option value="" disabled>
        {label}
      </option>
      {options.map(({ value, label }, index) => (
        <option key={index} value={value}>
          {label}
        </option>
      ))}
    </select>
  );
}

export default Select;
