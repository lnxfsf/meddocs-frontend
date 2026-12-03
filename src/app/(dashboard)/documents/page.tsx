const documents = [
  {
    name: "Blood Test Report.pdf",
    type: "Laboratory Report",
    date: "Dec 02, 2026",
    size: "245 KB",
    status: "Processed",
  },
  {
    name: "Discharge Summary.pdf",
    type: "Medical Report",
    date: "Dec 01, 2026",
    size: "512 KB",
    status: "Processed",
  },
  {
    name: "Prescription.pdf",
    type: "Prescription",
    date: "Nov 29, 2026",
    size: "120 KB",
    status: "Pending",
  },
  {
    name: "MRI Results.pdf",
    type: "Imaging Report",
    date: "Nov 28, 2026",
    size: "1.2 MB",
    status: "Processed",
  },
];

export default function DocumentsPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">
            Documents
          </h1>
          <p className="mt-2 text-slate-500">
            Manage and organize your medical documents.
          </p>
        </div>

        <button className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-medium text-white hover:bg-blue-700">
          + Upload Document
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Total Documents</p>
          <p className="mt-2 text-2xl font-bold">128</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Processed</p>
          <p className="mt-2 text-2xl font-bold text-emerald-600">96</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Pending</p>
          <p className="mt-2 text-2xl font-bold text-amber-600">32</p>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="border-b border-slate-200 p-6">
          <h2 className="font-semibold text-slate-900">
            All Documents
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            A list of your uploaded medical files.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="px-6 py-4 font-medium">Document</th>
                <th className="px-6 py-4 font-medium">Type</th>
                <th className="px-6 py-4 font-medium">Date</th>
                <th className="px-6 py-4 font-medium">Size</th>
                <th className="px-6 py-4 font-medium">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {documents.map((document) => (
                <tr key={document.name} className="hover:bg-slate-50">
                  <td className="px-6 py-4 font-medium text-slate-800">
                    {document.name}
                  </td>
                  <td className="px-6 py-4 text-slate-500">
                    {document.type}
                  </td>
                  <td className="px-6 py-4 text-slate-500">
                    {document.date}
                  </td>
                  <td className="px-6 py-4 text-slate-500">
                    {document.size}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        document.status === "Processed"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-amber-50 text-amber-700"
                      }`}
                    >
                      {document.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}