"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type ProcessButtonProps = {
  documentId: string;
  status: string;
};

export default function ProcessButton({
  documentId,
  status,
}: ProcessButtonProps) {
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleProcess() {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `/api/documents/${encodeURIComponent(documentId)}/process`,
        {
          method: "POST",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.detail || "Processing failed");
        return;
      }

      router.refresh();
    } catch {
      setError("Unable to connect to the server.");
    } finally {
      setLoading(false);
    }
  }

  if (status === "processed") {
    return (
      <span className="text-xs font-medium text-green-700">
        Completed
      </span>
    );
  }

  return (
    <div>
      <button
        type="button"
        onClick={handleProcess}
        disabled={loading || status === "processing"}
        className="rounded-lg bg-blue-50 px-3 py-2 text-xs font-medium text-blue-700 hover:bg-blue-100 disabled:opacity-50"
      >
        {loading ? "Processing..." : "Process"}
      </button>

      {error && (
        <p className="mt-1 max-w-40 text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}