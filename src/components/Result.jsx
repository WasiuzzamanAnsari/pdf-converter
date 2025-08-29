import React from "react";

// Result Component
// Displays download link and extracted text for PDF → Text
export default function Result({ outputUrl, extractedText, option }) {
  return (
    <div>
      {extractedText && option === "toText" && (
        <textarea
          className="mt-4 border p-2 w-96 h-64"
          value={extractedText}
          readOnly
        />
      )}
      {outputUrl && (
        <a
          href={outputUrl}
          download={option === "toPDF" ? "converted.pdf" : "extracted.txt"}
          className="mt-6 text-green-700 underline block"
        >
          Download {option === "toPDF" ? "PDF" : "Text"} File
        </a>
      )}
    </div>
  );
}
