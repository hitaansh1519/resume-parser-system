const fs = require("fs");
const pdfParse = require("pdf-parse");

async function extractTextFromResume(filePath) {
  try {
    const buffer = fs.readFileSync(filePath);
    const data = await pdfParse(buffer);
    return data.text;
  } catch (error) {
    console.error("PDF Parse Error:", error);
    throw error;
  }
}

module.exports = { extractTextFromResume };