import React from "react";

// FileUploader Component
// Handles file selection and passes file to parent
export default function FileUploader({ onFileChange, accept }) {
  return (
    <div className="mb-4">
      <input
        type="file"
        accept={accept}
        onChange={(e) => onFileChange(e.target.files[0])}
        className="border p-2"
      />
    </div>
  );
}
