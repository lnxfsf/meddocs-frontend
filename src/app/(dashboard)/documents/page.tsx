import { getDocuments } from "@/lib/documents";
import DocumentUpload from "@/components/DocumentUpload";
import ProcessButton from "@/components/ProcessButton";
import Link from "next/link";


export default async function DocumentsPage({searchParams}: {
  searchParams: Promise<{
    search?: string;
    document_type?: string;
    status?: string;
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
  });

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
        </div>

        {data.documents.length === 0 ? (
          <p className="p-8 text-center text-slate-500">
            No documents uploaded yet.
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
                      <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
                        {document.status}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {new Date(document.created_at).toLocaleDateString("en-GB")}
                    </td>

                    <td className="px-5 py-4">
                      <ProcessButton
                        documentId={document.id}
                        status={document.status}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}