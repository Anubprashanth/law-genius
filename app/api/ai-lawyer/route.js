import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from "@google/generative-ai";
import { extractTextFromBuffer } from '@/lib/pdf-loader';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function POST(req: NextRequest) {
  const formData = await req.formData();
  const file = formData.get('file') as File | null;
  const rawText = formData.get('text') as string;
  const mode = formData.get('mode') as 'advisory' | 'prediction' | 'report';

  let context = rawText || '';

  if (file) {
    const buffer = Buffer.from(await file.arrayBuffer());
    context = await extractTextFromBuffer(buffer);
  }

  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

  const prompts = {
    advisory: `Act as a senior Indian Legal Consultant. Analyze this context: ${context}. Provide a detailed legal advisory focusing on rights, liabilities, and immediate next steps.`,
    prediction: `Act as a legal analyst. Based on these facts: ${context}, predict the most likely court outcome. Provide a probability score and justify it with Indian case law logic.`,
    report: `Generate a formal Legal Audit Report for the following: ${context}. Include Summary, Key Clauses, Risks, and Recommendations.`
  };

  const result = await model.generateContent(prompts[mode]);
  const response = await result.response;
  
  return NextResponse.json({ output: response.text() });
}