
import Link from "next/link";
import { getDocuments } from "@/lib/documents";

export default async function Home() {
  const [
    allDocuments,
    processedDocuments,
    pendingDocuments,
    processingDocuments,
    extractionFailedDocuments,
    aiFailedDocuments,
  ] = await Promise.all([
    getDocuments({ limit: 5 }),
    getDocuments({ status: "processed", limit: 1 }),
    getDocuments({ status: "uploaded", limit: 1 }),
    getDocuments({ status: "processing", limit: 1 }),
    getDocuments({ status: "extraction_failed", limit: 1 }),
    getDocuments({ status: "ai_failed", limit: 1 }),
  ]);

  const failedCount = extractionFailedDocuments.total + aiFailedDocuments.total;

  const stats = [
    {
      title: "Total Documents",
      value: allDocuments.total,
      change: "All uploaded documents",
      color: "bg-emerald-50 text-emerald-700",
    },
    {
      title: "Processed Documents",
      value: processedDocuments.total,
      change: allDocuments.total > 0
        ? `${Math.round((processedDocuments.total / allDocuments.total) * 100)}% completion`
        : "No documents yet",

      color: "bg-emerald-50 text-emerald-700",
    },
    {
      title: "AI Analyses",
      value: processedDocuments.total,
      change: "Successfully analysed documents",
      color: "bg-violet-50 text-violet-700",

    },
    {
      title: "Pending",
      value: pendingDocuments.total,
      change: "Waiting for processing",
      color: "bg-amber-50 text-amber-700",
    },
    {
      title: "Processing",
      value: processingDocuments.total,
      change: "Currently being processed",
      color: "bg-sky-50 text-sky-700",
    },
    {
      title: "Failed",
      value: failedCount,
      change: "Documents requiring attention",
      color: "bg-red-50 text-red-700",

    },
  ];


  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">
          Dashboard
        </h1>
        <p className="mt-2 text-slate-500">
          Welcome back! Here is an overview of your medical documents.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map((stat) => (
          <div
            key={stat.title}
            className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">
                {stat.title}
              </p>

              <span className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${stat.color}`}>
                {stat.title === "Failed" ? "!" : "●"}
              </span>
            </div>

            <p className="mt-4 text-3xl font-bold text-slate-900">
              {stat.value}
            </p>

            <p className="mt-2 text-sm text-slate-500">
              {stat.change}
            </p>
          </div>


        ))}
      </div>

      {/* Recent Documents */}
      <section className="rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-200 p-6">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Recent Documents
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Your recently uploaded medical documents
            </p>
          </div>

          <Link
            href="/documents"
            className="text-sm font-medium text-blue-600 hover:text-blue-700"
          >
            View all
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="px-6 py-4 font-medium">Document</th>
                <th className="px-6 py-4 font-medium">Type</th>
                <th className="px-6 py-4 font-medium">Date</th>
                <th className="px-6 py-4 font-medium">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {allDocuments.documents.map((document) => (
                <tr key={document.id}>
                  <td className="px-6 py-4 font-medium text-slate-800">
                    <Link
                      href={`/documents/${document.id}`}
                      className="hover:text-blue-600"
                    >
                      {document.filename}
                    </Link>
                  </td>

                  <td className="px-6 py-4 text-slate-500">
                    {document.document_type || "Unclassified"}
                  </td>

                  <td className="px-6 py-4 text-slate-500">
                    {new Date(document.created_at).toLocaleDateString("en-GB")}
                  </td>

                  <td className="px-6 py-4">
                    <span className={`rounded-full px-3 py-1 text-xs font-medium ${document.status === "processed"
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-amber-50 text-amber-700"
                      }`}>
                      {document.status}
                    </span>
                  </td>
                </tr>
              ))}

              {allDocuments.documents.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-slate-500">
                    No documents uploaded yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
