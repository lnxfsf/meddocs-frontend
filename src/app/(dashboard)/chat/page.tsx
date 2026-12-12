
"use client";

import { useState, FormEvent } from "react";

type ChatSource = {
  filename: string;
  page_number: number;
  document_id: string;
};

type ChatResponse = {
  question: string;
  answer: string;
  sources: ChatSource[];
  chunks_found: number;
};

type Message = {
  role: "user" | "assistant";
  content: string;
  sources?: ChatSource[];
};

export default function ChatPage() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedQuestion = question.trim();

    if (!trimmedQuestion || loading) return;

    setQuestion("");
    setError("");
    setLoading(true);

    setMessages((previous) => [
      ...previous,
      { role: "user", content: trimmedQuestion },
    ]);

    try {
      const response = await fetch("/api/chat/ask", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question: trimmedQuestion,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Došlo je do greške.");
      }

      const result = data as ChatResponse;

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          content: result.answer,
          sources: result.sources,
        },
      ]);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Nije moguće dobiti odgovor."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto flex h-[calc(100vh-80px)] max-w-5xl flex-col px-4 py-6">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-slate-900">
          MedDocs AI
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Postavite pitanje o vašoj medicinskoj dokumentaciji.
        </p>
      </div>

      <div className="flex-1 space-y-6 overflow-y-auto rounded-xl border border-slate-200 bg-white p-5">
        {messages.length === 0 && (
          <div className="flex h-full min-h-64 flex-col items-center justify-center text-center">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-2xl">
              ✦
            </div>

            <h2 className="text-lg font-medium text-slate-800">
              Kako mogu pomoći?
            </h2>

            <p className="mt-2 max-w-md text-sm text-slate-500">
              Pitajte me o rezultatima analiza, datumima,
              vrijednostima i informacijama iz vaših dokumenata.
            </p>
          </div>
        )}

        {messages.map((message, index) => (
          <div
            key={index}
            className={`flex ${
              message.role === "user"
                ? "justify-end"
                : "justify-start"
            }`}
          >
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                message.role === "user"
                  ? "bg-blue-600 text-white"
                  : "bg-slate-100 text-slate-800"
              }`}
            >
              <p className="whitespace-pre-wrap text-sm leading-7">
                {message.content}
              </p>

              {message.sources && message.sources.length > 0 && (
                <div className="mt-4 border-t border-slate-300 pt-3">
                  <p className="mb-2 text-xs font-semibold text-slate-500">
                    IZVORI
                  </p>

                  <div className="space-y-2">
                    {message.sources.map((source, sourceIndex) => (
                      <a
                        key={`${source.document_id}-${source.page_number}-${sourceIndex}`}
                        href={`/documents/${source.document_id}`}
                        className="block text-xs text-blue-700 hover:underline"
                      >
                        📄 {source.filename} — strana{" "}
                        {source.page_number}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start">
            <div className="rounded-2xl bg-slate-100 px-4 py-3 text-sm text-slate-500">
              MedDocs AI razmišlja...
            </div>
          </div>
        )}
      </div>

      {error && (
        <p className="mt-3 text-sm text-red-600">{error}</p>
      )}

      <form onSubmit={handleSubmit} className="mt-4 flex gap-3">
        <input
          type="text"
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          placeholder="Npr. Koja je vrijednost hemoglobina?"
          maxLength={2000}
          disabled={loading}
          className="min-w-0 flex-1 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:opacity-60"
        />

        <button
          type="submit"
          disabled={loading || question.trim().length < 2}
          className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Pošalji
        </button>
      </form>
    </div>
  );
}
