"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function DocumentUpload() {
  const router = useRouter();

  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleUpload() {
    if (!file) return;

    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/documents/upload", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.detail || "Upload failed");
        return;
      }

      setSuccess("Document uploaded successfully!");
      setFile(null);

      router.refresh();
    } catch {
      setError("Unable to connect to the server.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <h2 className="text-lg font-semibold text-slate-900">
        Upload Document
      </h2>

      <p className="mt-1 text-sm text-slate-500">
        Select a PDF medical document (maximum 20 MB).
      </p>

      <div className="mt-5 ">
        <input
          type="file"
          accept=".pdf,application/pdf"
          onChange={(event) => {
            const selectedFile = event.target.files?.[0];

            setError("");
            setSuccess("");

            if (!selectedFile) {
              setFile(null);
              return;
            }

            if (
              selectedFile.type !== "application/pdf" &&
              !selectedFile.name.toLowerCase().endsWith(".pdf")
            ) {
              setFile(null);
              setError("Only PDF files are allowed.");
              event.target.value = "";
              return;
            }

            if (selectedFile.size > 20 * 1024 * 1024) {
              setFile(null);
              setError("File size must not exceed 20 MB.");
              event.target.value = "";
              return;
            }

            setFile(selectedFile);
          }}
          className="block w-full text-sm text-slate-600 file:mr-4 file:rounded-lg file:border-0 file:bg-blue-50 file:px-4 file:py-2 file:font-medium file:text-blue-700 hover:file:bg-blue-100"
        />
      </div>

      {file && (
        <p className="mt-3 text-sm text-slate-600">
          Selected: {file.name}
        </p>
      )}

      {error && (
        <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
          {error}
        </p>
      )}

      {success && (
        <p className="mt-4 rounded-lg bg-green-50 p-3 text-sm text-green-700">
          {success}
        </p>
      )}

      <button
        onClick={handleUpload}
        disabled={!file || loading}
        className="mt-5 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? "Uploading..." : "Upload PDF"}
      </button>
    </div>
  );
}