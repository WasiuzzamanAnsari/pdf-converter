// pdfApi.js
// Service file to handle API requests to PDF.co

export async function convertFile(file, option) {
  const formData = new FormData();
  formData.append("file", file);

  // Select API endpoint based on conversion type
  let apiUrl =
    option === "toPDF"
      ? "https://api.pdf.co/v1/file/convert/to/pdf"
      : "https://api.pdf.co/v1/file/convert/to/jpg";

  try {
    const response = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "x-api-key": "ansariwasi117@gmail.com_UBaPDeobpQBxnZrkXIhCMrykbe2xbMPS6bvtl5Ew7fhwHvq8tBTBRhnSzzxQ16HR",
      },
      body: formData,
    });

    const result = await response.json();
    return result;
  } catch (error) {
    console.error("API Error:", error);
    return { error: true, message: "Network error occurred." };
  }
}
