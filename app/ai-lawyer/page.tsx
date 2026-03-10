"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";
import {
  Scale,
  FileText,
  Gavel,
  BarChart3,
  MessageSquare,
  Upload,
  Loader2,
  AlertCircle
} from "lucide-react";

import { PageHeader } from "../components/PageHeader";
import { Footer } from "../components/Footer";

export default function AILawyerPage() {

  const [file, setFile] = useState<File | null>(null);
  const [text, setText] = useState("");
  const [question, setQuestion] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const analyzeCase = async (action = "question") => {

    if (!file && !text) {
      alert("Please upload a case document or paste the case text.");
      return;
    }

    setLoading(true);

    const formData = new FormData();

    if (file) formData.append("file", file);
    if (text) formData.append("text", text);
    if (question) formData.append("question", question);

    formData.append("action", action);

    try {

      const res = await fetch("/api/ai-lawyer", {
        method: "POST",
        body: formData
      });

      const data = await res.json();

      setResult(data.result || data.output);

    } catch (error) {

      console.error("AI analysis failed:", error);

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="flex flex-col min-h-screen bg-zinc-50">

      <PageHeader
        title="AI Lawyer"
        description="Professional legal analysis, outcome prediction, and advisory powered by specialized Indian Law AI."
        icon={<Gavel className="w-6 h-6 text-amber-600" />}
        accentColor="amber"
      />

      <main className="flex-1 max-w-7xl mx-auto w-full p-4 md:p-8">

        <div className="flex flex-col lg:flex-row gap-8 mt-4">

          {/* LEFT SIDEBAR */}

          <aside className="w-full lg:w-72 space-y-4">

            <div className="bg-white rounded-2xl border border-zinc-200 p-5 shadow-sm">

              <h3 className="text-sm font-bold text-zinc-900 uppercase tracking-wider mb-4 flex items-center gap-2">
                <Scale className="w-4 h-4 text-amber-500" />
                Case Tools
              </h3>

              <div className="flex flex-col gap-2">

                <ToolButton
                  onClick={() => analyzeCase("summary")}
                  icon={<FileText className="w-4 h-4" />}
                  label="Summarize Case"
                  loading={loading}
                />

                <ToolButton
                  onClick={() => analyzeCase("advisory")}
                  icon={<Gavel className="w-4 h-4" />}
                  label="Legal Advisory"
                  loading={loading}
                />

                <ToolButton
                  onClick={() => analyzeCase("prediction")}
                  icon={<BarChart3 className="w-4 h-4" />}
                  label="Outcome Prediction"
                  loading={loading}
                />

              </div>

            </div>

            {/* DISCLAIMER */}

            <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl">

              <div className="flex gap-2 text-amber-800">

                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />

                <p className="text-xs leading-relaxed">
                  <strong>Disclaimer:</strong> This information is for educational
                  purposes only. Always consult a professional advocate for
                  specific legal matters.
                </p>

              </div>

            </div>

          </aside>

          {/* MAIN PANEL */}

          <div className="flex-1 space-y-6">

            <section className="bg-white rounded-2xl border border-zinc-200 p-6 shadow-sm space-y-6">

              {/* FILE UPLOAD */}

              <div className="space-y-2">

                <label className="text-sm font-semibold text-zinc-700">
                  Case Document (PDF)
                </label>

                <div className="relative group cursor-pointer border-2 border-dashed border-zinc-200 rounded-xl p-8 hover:border-amber-500/50 hover:bg-zinc-50">

                  <input
                    type="file"
                    accept="application/pdf"
                    onChange={(e) => setFile(e.target.files?.[0] || null)}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />

                  <div className="flex flex-col items-center text-center">

                    <Upload className={`w-10 h-10 mb-2 ${file ? "text-amber-500" : "text-zinc-400"}`} />

                    <p className="text-sm font-medium text-zinc-600">

                      {file ? file.name : "Click to upload case document"}

                    </p>

                    <p className="text-xs text-zinc-400 mt-1">
                      PDF format supported
                    </p>

                  </div>

                </div>

              </div>

              {/* OR DIVIDER */}

              <div className="relative flex items-center py-2">

                <div className="flex-grow border-t border-zinc-200"></div>

                <span className="mx-4 text-xs font-bold text-zinc-400 uppercase">
                  OR
                </span>

                <div className="flex-grow border-t border-zinc-200"></div>

              </div>

              {/* TEXT INPUT */}

              <div className="space-y-2">

                <label className="text-sm font-semibold text-zinc-700">
                  Paste Case Text
                </label>

                <textarea
                  rows={6}
                  placeholder="Paste details from the case file..."
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  className="w-full rounded-xl border border-zinc-200 bg-zinc-50 p-4 text-sm focus:ring-2 focus:ring-amber-500/20 outline-none"
                />

              </div>

              {/* QUESTION BAR */}

              <div className="pt-4 border-t border-zinc-100 flex gap-3">

                <div className="flex-1 relative">

                  <MessageSquare className="absolute left-3 top-3 w-5 h-5 text-zinc-400" />

                  <input
                    type="text"
                    placeholder="Ask a question about this case..."
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-zinc-200 text-sm"
                  />

                </div>

                <button
                  onClick={() => analyzeCase("question")}
                  disabled={loading}
                  className="px-6 py-2.5 bg-amber-500 hover:bg-amber-600 text-white rounded-xl font-bold flex items-center gap-2 shadow-lg disabled:opacity-50"
                >

                  {loading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    "Ask AI"
                  )}

                </button>

              </div>

            </section>

            {/* RESULT PANEL */}

            {result && (

              <div className="bg-white border border-zinc-200 rounded-2xl p-6 shadow-md">

                <div className="flex items-center gap-2 mb-6 border-b pb-4">

                  <div className="p-2 bg-amber-100 rounded-lg">
                    <Scale className="w-5 h-5 text-amber-600" />
                  </div>

                  <h2 className="text-xl font-bold text-zinc-900">
                    AI Legal Analysis Result
                  </h2>

                </div>

                <div className="prose prose-zinc max-w-none">

                  <ReactMarkdown
                    components={{
                      h1: ({ node, ...props }) => <h1 className="text-2xl font-bold mb-3" {...props} />,
                      h2: ({ node, ...props }) => <h2 className="text-xl font-semibold mt-6 mb-2" {...props} />,
                      h3: ({ node, ...props }) => <h3 className="text-lg font-semibold mt-4 mb-2" {...props} />,
                      p: ({ node, ...props }) => <p className="text-sm text-zinc-700 mb-3 leading-relaxed" {...props} />,
                      li: ({ node, ...props }) => <li className="text-sm text-zinc-700 ml-4 mb-1" {...props} />
                    }}
                  >
                    {result}
                  </ReactMarkdown>

                </div>

              </div>

            )}

          </div>

        </div>

      </main>

      <Footer />

    </div>

  );

}

/* TOOL BUTTON */

function ToolButton({ onClick, icon, label, loading }: any) {

  return (

    <button
      onClick={onClick}
      disabled={loading}
      className="w-full flex items-center gap-3 px-4 py-3 text-sm font-semibold text-zinc-600 hover:text-amber-600 hover:bg-amber-50 rounded-xl transition-all disabled:opacity-50"
    >

      <div className="text-zinc-400">
        {icon}
      </div>

      {label}

    </button>

  );

}