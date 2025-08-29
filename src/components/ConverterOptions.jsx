import React from "react";

// ConverterOptions Component
// Dropdown to choose conversion type
export default function ConverterOptions({ option, setOption }) {
  return (
    <div className="mb-4">
      <select
        value={option}
        onChange={(e) => setOption(e.target.value)}
        className="border p-2"
      >
        <option value="toPDF">Text → PDF</option>
        <option value="toText">PDF → Text</option>
      </select>
    </div>
  );
}
