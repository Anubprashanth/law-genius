import pdf from "pdf-parse";

export async function extractTextFromPDF(file) {

  const buffer = Buffer.from(await file.arrayBuffer());

  const data = await pdf(buffer);

  return data.text;
}