import React, { useState } from "react";
import { jsPDF } from "jspdf";
import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf"; // only import PDF.js
import FileUploader from "./components/FileUploader";
import ConverterOptions from "./components/ConverterOptions";
import Result from "./components/Result";

// Set workerSrc to PDF.js CDN
pdfjsLib.GlobalWorkerOptions.workerSrc =
  "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.12.313/pdf.worker.min.js";

export default function App() {
  const [file, setFile] = useState(null);
  const [option, setOption] = useState("toPDF");
  const [outputUrl, setOutputUrl] = useState("");
  const [extractedText, setExtractedText] = useState("");

  const convertToPDF = async () => {
    if (!file) return alert("Please upload a text file!");
    const text = await file.text();
    const doc = new jsPDF();
    doc.text(text, 10, 10);
    const pdfBlob = doc.output("blob");
    setOutputUrl(URL.createObjectURL(pdfBlob));
  };

  const convertPDFtoText = async () => {
    if (!file) return alert("Please upload a PDF file!");
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;

    let fullText = "";
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const content = await page.getTextContent();
      const strings = content.items.map((item) => item.str);
      fullText += strings.join(" ") + "\n\n";
    }

    setExtractedText(fullText);
    const blob = new Blob([fullText], { type: "text/plain" });
    setOutputUrl(URL.createObjectURL(blob));
  };

  const handleConvert = () => {
    setOutputUrl("");
    setExtractedText("");
    if (option === "toPDF") convertToPDF();
    else convertPDFtoText();
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6 text-blue-700">
        Frontend PDF Converter
      </h1>

      <FileUploader
        onFileChange={setFile}
        accept={option === "toPDF" ? ".txt" : ".pdf"}
      />

      <ConverterOptions option={option} setOption={setOption} />

      <button
        onClick={handleConvert}
        className="bg-blue-600 text-white px-4 py-2 rounded shadow hover:bg-blue-700"
      >
        Convert
      </button>

      <Result outputUrl={outputUrl} extractedText={extractedText} option={option} />
    </div>
  );
}
