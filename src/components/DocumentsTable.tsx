
"use client";

import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import Link from "next/link";
import type { Document } from "@/lib/documents";
import ProcessButton from "@/components/ProcessButton";
import DeleteButton from "@/components/DeleteButton";

type DocumentsTableProps = {
    documents: Document[];
};

export default function DocumentsTable({
    documents,
}: DocumentsTableProps) {
    const router = useRouter();

    const [selectedIds, setSelectedIds] = useState<string[]>([]);
    const [confirming, setConfirming] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const documentsKey = documents.map((document) => document.id).join(",");

    useEffect(() => {
        setSelectedIds([]);
        setConfirming(false);
        setError("");
    }, [documentsKey]);

    const allSelected =
        documents.length > 0 &&
        documents.every((doc) => selectedIds.includes(doc.id));

    function toggleDocument(id: string) {
        setSelectedIds((current) =>
            current.includes(id)
                ? current.filter((selectedId) => selectedId !== id)
                : [...current, id]
        );
    }

    function toggleAll() {
        if (allSelected) {
            setSelectedIds([]);
        } else {
            setSelectedIds(documents.map((doc) => doc.id));
        }
    }

    async function handleBulkDelete() {
        setLoading(true);
        setError("");

        try {
            const response = await fetch("/api/documents/bulk-delete", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    document_ids: selectedIds,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                setError(data.detail || "Failed to delete documents");
                return;
            }

            setSelectedIds([]);
            setConfirming(false);
            router.refresh();
        } catch {
            setError("Unable to connect to the server.");
        } finally {
            setLoading(false);
        }
    }

    function getStatusStyle(status: string) {
        switch (status) {
            case "processed":
                return "bg-green-50 text-green-700";
            case "processing":
                return "bg-blue-50 text-blue-700";
            case "uploaded":
                return "bg-slate-100 text-slate-700";
            case "extracted":
                return "bg-purple-50 text-purple-700";
            case "extraction_failed":
            case "ai_failed":
                return "bg-red-50 text-red-700";
            default:
                return "bg-slate-100 text-slate-600";
        }
    }

    function formatStatus(status: string) {
        return status.replaceAll("_", " ");
    }

    return (
        <div>
            {selectedIds.length > 0 && (
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-blue-50 p-4">
                    <p className="text-sm font-medium text-blue-800">
                        {selectedIds.length} document(s) selected
                    </p>

                    {!confirming ? (
                        <button
                            type="button"
                            onClick={() => {
                                setError("");
                                setConfirming(true);
                            }}
                            className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
                        >
                            Delete Selected
                        </button>
                    ) : (
                        <div className="flex flex-wrap items-center gap-2">
                            <span className="text-sm text-red-700">
                                Delete {selectedIds.length} selected documents?
                            </span>

                            <button
                                type="button"
                                onClick={() => setConfirming(false)}
                                disabled={loading}
                                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                            >
                                Cancel
                            </button>

                            <button
                                type="button"
                                onClick={handleBulkDelete}
                                disabled={loading}
                                className="rounded-lg bg-red-600 px-3 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-50"
                            >
                                {loading ? "Deleting..." : "Confirm Delete"}
                            </button>
                        </div>
                    )}

                    {error && (
                        <p className="w-full text-sm text-red-600">{error}</p>
                    )}
                </div>
            )}

            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 text-slate-500">
                        <tr>
                            <th className="w-12 px-5 py-3">
                                <input
                                    type="checkbox"
                                    checked={allSelected}
                                    onChange={toggleAll}
                                    aria-label="Select all documents on this page"
                                    className="h-4 w-4 rounded border-slate-300"
                                />
                            </th>
                            <th className="px-5 py-3 font-medium">Filename</th>
                            <th className="px-5 py-3 font-medium">Type</th>
                            <th className="px-5 py-3 font-medium">Pages</th>
                            <th className="px-5 py-3 font-medium">Status</th>
                            <th className="px-5 py-3 font-medium">Date</th>
                            <th className="px-5 py-3 font-medium">Action</th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-slate-100">
                        {documents.map((document) => (
                            <tr key={document.id}>
                                <td className="px-5 py-4">
                                    <input
                                        type="checkbox"
                                        checked={selectedIds.includes(document.id)}
                                        onChange={() => toggleDocument(document.id)}
                                        aria-label={`Select ${document.filename}`}
                                        className="h-4 w-4 rounded border-slate-300"
                                    />
                                </td>

                                <td className="px-5 py-4 font-medium text-slate-900">
                                    <Link
                                        href={`/documents/${document.id}`}
                                        className="hover:underline"
                                    >
                                        {document.filename}
                                    </Link>
                                </td>

                                <td className="px-5 py-4 text-slate-600">
                                    {document.document_type || "Not classified"}
                                </td>

                                <td className="px-5 py-4 text-slate-600">
                                    {document.total_pages}
                                </td>

                                <td className="px-5 py-4">
                                    <span
                                        className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${getStatusStyle(document.status)}`}
                                    >
                                        {formatStatus(document.status)}
                                    </span>
                                </td>

                                <td className="px-5 py-4 text-slate-600">
                                    {new Date(document.created_at).toLocaleDateString("en-GB")}
                                </td>

                                <td className="px-5 py-4">
                                    <div className="flex items-center gap-2">
                                        <ProcessButton
                                            documentId={document.id}
                                            status={document.status}
                                        />

                                        <DeleteButton
                                            documentId={document.id}
                                            filename={document.filename}
                                        />
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
