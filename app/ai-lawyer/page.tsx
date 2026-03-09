"use client";
import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export default function AILawyer() {
  const [text, setText] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAction = async (mode: string) => {
    setLoading(true);
    const formData = new FormData();
    if (file) formData.append('file', file);
    formData.append('text', text);
    formData.append('mode', mode);

    const res = await fetch('/api/ai-lawyer', { method: 'POST', body: formData });
    const data = await res.json();
    setResult(data.output);
    setLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto p-8 space-y-6">
      <h1 className="text-3xl font-bold">AI Lawyer Assistance</h1>
      
      <div className="grid gap-4">
        <input type="file" onChange={(e) => setFile(e.target.files?.[0] || null)} className="border p-2 rounded" />
        <p className="text-center font-semibold">OR</p>
        <Textarea 
          placeholder="Paste case details or legal text here..." 
          value={text} 
          onChange={(e) => setText(e.target.value)}
          className="h-40"
        />
      </div>

      <div className="flex gap-4">
        <Button onClick={() => handleAction('advisory')} disabled={loading}>Legal Advisory</Button>
        <Button onClick={() => handleAction('prediction')} variant="secondary" disabled={loading}>Predict Outcome</Button>
        <Button onClick={() => handleAction('report')} variant="outline" disabled={loading}>Generate Report</Button>
      </div>

      {result && (
        <div className="mt-8 p-6 bg-slate-900 text-white rounded-lg whitespace-pre-wrap">
          <h2 className="text-xl font-bold mb-4 underline">AI Analysis Results</h2>
          {result}
        </div>
      )}
    </div>
  );
}