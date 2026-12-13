
"use client";

import { useEffect, useState, FormEvent } from "react";

type ChatDocument = {
  id: string;
  filename: string;
};

type ChatSource = {
  filename: string;
  page_number: number;
  document_id: string;
};

type Message = {
  id?: string;
  role: "user" | "assistant";
  content: string;
  sources?: ChatSource[];
};

type Conversation = {
  id: string;
  title: string;
  created_at: string;
  updated_at: string;
};

type ChatResponse = {
  conversation_id: string;
  question: string;
  answer: string;
  sources: ChatSource[];
  chunks_found: number;
};

export default function ChatClient({
  documents,
}: {
  documents: ChatDocument[];
}) {
  const [question, setQuestion] = useState("");
  const [selectedDocument, setSelectedDocument] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeConversationId, setActiveConversationId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function loadConversations() {
    try {
      const response = await fetch("/api/chat/conversations", {
        cache: "no-store",
      });

      if (!response.ok) {
        throw new Error("Nije moguće učitati istoriju razgovora.");
      }

      const data = await response.json();
      setConversations(data);
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    loadConversations();
  }, []);

  function newConversation() {
    setActiveConversationId(null);
    setMessages([]);
    setQuestion("");
    setError("");
  }

  async function openConversation(id: string) {
    if (loading) return;

    setError("");
    setLoading(true);

    try {
      const response = await fetch(`/api/chat/conversations/${id}`);

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Nije moguće učitati razgovor.");
      }

      setActiveConversationId(data.id);
      setMessages(data.messages);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Greška pri učitavanju razgovora."
      );
    } finally {
      setLoading(false);
    }
  }

  async function deleteConversation(id: string) {
    if (loading) return;

    if (!window.confirm("Da li ste sigurni da želite obrisati ovaj razgovor?")) {
      return;
    }

    try {
      const response = await fetch(`/api/chat/conversations/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Nije moguće obrisati razgovor.");
      }

      setConversations((previous) =>
        previous.filter((conversation) => conversation.id !== id)
      );

      if (activeConversationId === id) {
        newConversation();
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Greška pri brisanju razgovora."
      );
    }
  }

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
          document_id: selectedDocument || null,
          conversation_id: activeConversationId,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Došlo je do greške.");
      }

      const result = data as ChatResponse;

      setActiveConversationId(result.conversation_id);

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          content: result.answer,
          sources: result.sources,
        },
      ]);

      await loadConversations();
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
    <div className="mx-auto flex h-[calc(100vh-80px)] max-w-7xl gap-5 px-4 py-6">

      {/* Conversation history */}
      <aside className="hidden w-64 shrink-0 flex-col rounded-xl border border-slate-200 bg-white p-3 md:flex">
        <button
          onClick={newConversation}
          disabled={loading}
          className="mb-4 w-full flex items-center gap-2 justify-center rounded-xl bg-blue-600 px-4 py-3 text-sm font-medium text-white transition hover:bg-blue-700 disabled:opacity-50"
        >
          <img src="/plus.svg" alt="Plus" className="h-4 w-4" />
          New conversation
        </button>

        <h2 className="mb-3 px-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
          Chat history
        </h2>

        <div className="flex-1 space-y-1 overflow-y-auto">
          {conversations.length === 0 && (
            <p className="px-2 py-3 text-sm text-slate-400">
              Još nema razgovora.
            </p>
          )}

          {conversations.map((conversation) => (
            <div
              key={conversation.id}
              className={`group flex items-center gap-1 rounded-lg ${
                activeConversationId === conversation.id
                  ? "bg-blue-50"
                  : "hover:bg-slate-50"
              }`}
            >
              <button
                onClick={() => openConversation(conversation.id)}
                disabled={loading}
                className="min-w-0 flex-1 truncate px-3 py-3 text-left text-sm text-slate-700 disabled:opacity-50"
                title={conversation.title}
              >
                {conversation.title}
              </button>

              <button
                onClick={() => deleteConversation(conversation.id)}
                disabled={loading}
                title="Obriši razgovor"
                className="mr-2 rounded-md px-2 py-1 text-slate-400 opacity-0 transition hover:bg-red-50 hover:text-red-600 group-hover:opacity-100 disabled:opacity-30"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      </aside>

      {/* Main chat */}
      <div className="flex min-w-0 flex-1 flex-col">

        <div className="mb-6">
          <h1 className="text-2xl font-semibold text-slate-900">
            MedDocs AI
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Ask a question about your medical records.
          </p>
        </div>

        <div className="mb-4">
          <label
            htmlFor="document-select"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Search documents
          </label>

          <select
            id="document-select"
            value={selectedDocument}
            onChange={(event) => setSelectedDocument(event.target.value)}
            disabled={loading}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:opacity-60"
          >
            <option value="">All documents</option>

            {documents.map((document) => (
              <option key={document.id} value={document.id}>
                {document.filename}
              </option>
            ))}
          </select>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto rounded-xl border border-slate-200 bg-white p-5">
          {messages.length === 0 && (
            <div className="flex h-full min-h-64 flex-col items-center justify-center text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-2xl">
                ✦
              </div>

              <h2 className="text-lg font-medium text-slate-800">
                How can I help?
              </h2>

              <p className="mt-2 max-w-md text-sm text-slate-500">
                Ask me about your test results, dates,
                values and information from your documents.
              </p>
            </div>
          )}

          {messages.map((message, index) => (
            <div
              key={message.id || index}
              className={`flex ${
                message.role === "user" ? "justify-end" : "justify-start"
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
                          📄 {source.filename} — strana {source.page_number}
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
                MedDocs AI is thinking...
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
            placeholder="e.g., What is the hemoglobin value?"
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
    </div>
  );
}
