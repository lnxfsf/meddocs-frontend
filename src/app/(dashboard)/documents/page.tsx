import { getDocuments } from "@/lib/documents";
import DocumentUpload from "@/components/DocumentUpload";
import ProcessButton from "@/components/ProcessButton";
import Link from "next/link";
import DeleteButton from "@/components/DeleteButton";

export default async function DocumentsPage({ searchParams }: {
  searchParams: Promise<{
    search?: string;
    document_type?: string;
    status?: string;
    sort_by?: string;
    order?: string;
    skip?: string;
  }>;
}) {

  const params = await searchParams;



  const data = await getDocuments({
    search: params.search ?? "",
    document_type: params.document_type ?? "",
    status: params.status ?? "",
    skip: Number(params.skip ?? 0),
    limit: 20,
    sort_by: params.sort_by === "filename" ? "filename" : "created_at",
    order: params.order === "asc" ? "asc" : "desc",
  });


  const limit = 20;
  const currentPage = Math.floor(Number(params.skip ?? 0) / limit) + 1;
  const totalPages = Math.ceil(data.total / limit);

  const previousSkip = Math.max(0, (currentPage - 2) * limit);
  const nextSkip = currentPage * limit;

  const hasPrevious = currentPage > 1;
  const hasNext = currentPage < totalPages;


  const createPageUrl = (skip: number) => {
    const query = new URLSearchParams();

    if (params.search) query.set("search", params.search);
    if (params.document_type) query.set("document_type", params.document_type);
    if (params.status) query.set("status", params.status);
    if (params.sort_by) query.set("sort_by", params.sort_by);
    if (params.order) query.set("order", params.order);


    query.set("skip", String(skip));

    return `/documents?${query.toString()}`;
  };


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
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">
          Documents
        </h1>
        <p className="mt-2 text-slate-500">
          Manage and analyze your medical documents.
        </p>
      </div>

      <div className="mb-6">
        <DocumentUpload />
      </div>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Total Documents</p>
          <p className="mt-2 text-3xl font-bold">{data.total}</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Loaded Documents</p>
          <p className="mt-2 text-3xl font-bold">
            {data.documents.length}
          </p>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="border-b border-slate-200 p-5">
          <h2 className="font-semibold">All Documents</h2>



          <form
            method="GET"
            action="/documents"
            className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3 lg:grid-cols-6"
          >
            <input
              type="text"
              name="search"
              defaultValue={params.search ?? ""}
              placeholder="Search filename..."
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
            />

            <select
              name="document_type"
              defaultValue={params.document_type ?? ""}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
            >
              <option value="">All document types</option>
              <option value="Laboratory Report">Laboratory Report</option>
              <option value="Medical Report">Medical Report</option>
              <option value="Discharge Summary">Discharge Summary</option>
              <option value="Prescription">Prescription</option>
              <option value="Imaging Report">Imaging Report</option>
              <option value="Other">Other</option>
            </select>

            <select
              name="status"
              defaultValue={params.status ?? ""}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
            >
              <option value="">All statuses</option>
              <option value="uploaded">Uploaded</option>
              <option value="processing">Processing</option>
              <option value="processed">Processed</option>
              <option value="extraction_failed">Extraction failed</option>
              <option value="ai_failed">AI failed</option>
            </select>





            <select
              name="sort_by"
              defaultValue={params.sort_by ?? "created_at"}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
            >
              <option value="created_at">Date added</option>
              <option value="filename">Filename</option>
            </select>

            <select
              name="order"
              defaultValue={params.order ?? "desc"}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
            >
              <option value="desc">
                {params.sort_by === "filename" ? "Z–A" : "Newest first"}
              </option>
              <option value="asc">
                {params.sort_by === "filename" ? "A–Z" : "Oldest first"}
              </option>
            </select>



            <div className="flex gap-2">
              <button
                type="submit"
                className="flex-1 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
              >
                Filter
              </button>

              <Link
                href="/documents"
                className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
              >
                Reset
              </Link>
            </div>
          </form>

        </div>

        {data.documents.length === 0 ? (
          <p className="p-8 text-center text-slate-500">
            <p className="p-8 text-center text-slate-500">
              {params.search || params.document_type || params.status
                ? "No documents match your filters."
                : "No documents uploaded yet."}
            </p>
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-slate-500">
                <tr>
                  <th className="px-5 py-3 font-medium">Filename</th>
                  <th className="px-5 py-3 font-medium">Type</th>
                  <th className="px-5 py-3 font-medium">Pages</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                  <th className="px-5 py-3 font-medium">Date</th>
                  <th className="px-5 py-3 font-medium">Action</th>

                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {data.documents.map((document) => (
                  <tr key={document.id}>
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
                      <span className={`rounded-full px-3 py-1 text-xs font-medium ${getStatusStyle(document.status)}`}>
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
        )}
      </div>

      <div className="mt-5 flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4">
        <p className="text-sm text-slate-500">
          Page {currentPage} of {totalPages || 1}
          <span className="ml-2">
            ({data.total} documents)
          </span>
        </p>

        <div className="flex gap-2">
          <Link
            href={createPageUrl(previousSkip)}
            aria-disabled={!hasPrevious}
            className={`rounded-lg border px-4 py-2 text-sm font-medium ${hasPrevious
              ? "border-slate-300 text-slate-700 hover:bg-slate-50"
              : "pointer-events-none border-slate-200 text-slate-300"
              }`}
          >
            Previous
          </Link>

          <Link
            href={createPageUrl(nextSkip)}
            aria-disabled={!hasNext}
            className={`rounded-lg border px-4 py-2 text-sm font-medium ${hasNext
              ? "border-slate-300 text-slate-700 hover:bg-slate-50"
              : "pointer-events-none border-slate-200 text-slate-300"
              }`}
          >
            Next
          </Link>
        </div>
      </div>
    </div>
  );
}