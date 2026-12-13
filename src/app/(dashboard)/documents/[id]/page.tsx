import { getDocument } from "@/lib/documents";
import { notFound } from "next/navigation";
import Link from "next/link";

export default async function DocumentDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  let document;

  try {
    document = await getDocument(id);
  } catch (error) {
    if (
      error instanceof Error &&
      error.message === "Document not found"
    ) {
      notFound();
    }

    throw error;
  }

  const extractedData = document.extracted_data;

  return (
    <div className="p-4 w-full">
      <Link
        href="/documents"
        className="group inline-flex items-center  rounded-lg px-3 py-2 text-sm font-medium text-slate-500 transition-all hover:bg-slate-100 hover:text-slate-700"

      >

        <img
          src="/back.svg"
          alt=""
          className="h-4 w-8 transition-transform group-hover:-translate-x-1"
        />
        Back to Documents
      </Link>

      {/* Document header */}
      <div className="mt-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">
            {document.filename}
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            {document.document_type || "Unclassified"} ·{" "}
            {document.total_pages} pages
          </p>
        </div>

        <span className="rounded-full bg-green-50 px-4 py-2 text-sm font-medium text-green-700">
          {document.status}
        </span>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">

        {/* PDF Preview - Left */}
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="border-b border-slate-200 p-5">
            <h2 className="font-semibold text-slate-900">
              Original Document
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Original uploaded PDF document.
            </p>
          </div>

          <iframe
            src={`/api/documents/${encodeURIComponent(document.id)}/file`}
            className="h-[800px] w-full"
            title="PDF Preview"
          />
        </div>

        {/* AI Analysis - Right */}
        <div className="space-y-6">

          <section className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-semibold text-slate-900">
              AI Summary
            </h2>

            <p className="mt-3 leading-7 text-slate-600">
              {document.summary || "No summary available."}
            </p>
          </section>

          <div className="grid grid-cols-2 gap-3">
            <InfoCard
              label="Document Type"
              value={document.document_type || "Not classified"}
            />

            <InfoCard
              label="AI Confidence"
              value={
                document.classification_confidence !== null
                  ? `${(document.classification_confidence * 100).toFixed(0)}%`
                  : "N/A"
              }
            />

            <InfoCard
              label="Pages"
              value={String(document.total_pages)}
            />

            <InfoCard
              label="Uploaded"
              value={new Date(document.created_at).toLocaleDateString("en-GB")}
            />
          </div>

          {/* Patient information */}
          {extractedData && (
            <section className="mt-6 rounded-xl border border-slate-200 bg-white p-6">
              <h2 className="text-lg font-semibold text-slate-900">
                Extracted Information
              </h2>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-sm text-slate-500">Patient Name</p>
                  <p className="mt-1 font-medium text-slate-900">
                    {extractedData.patient_name || "Not available"}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-slate-500">Document Date</p>
                  <p className="mt-1 font-medium text-slate-900">
                    {extractedData.document_date || "Not available"}
                  </p>
                </div>
              </div>
            </section>
          )}


        </div>
      </div>






      {/* Laboratory results */}
      {extractedData?.tests && extractedData.tests.length > 0 && (
        <section className="mt-6 overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="border-b border-slate-200 p-6">
            <h2 className="text-lg font-semibold text-slate-900">
              Laboratory Results
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Values extracted by AI from the document.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-slate-500">
                <tr>
                  <th className="px-6 py-3 font-medium">Test</th>
                  <th className="px-6 py-3 font-medium">Value</th>
                  <th className="px-6 py-3 font-medium">Unit</th>
                  <th className="px-6 py-3 font-medium">Reference Range</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {extractedData.tests.map((test, index) => (
                  <tr key={`${test.name}-${index}`}>
                    <td className="px-6 py-4 font-medium text-slate-900">
                      {test.name}
                    </td>

                    <td className="px-6 py-4 text-slate-700">
                      {test.value}
                    </td>

                    <td className="px-6 py-4 text-slate-600">
                      {test.unit}
                    </td>

                    <td className="px-6 py-4 text-slate-600">
                      {test.reference_range}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}

function InfoCard({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="mt-2 font-semibold text-slate-900">{value}</p>
    </div>
  );
}