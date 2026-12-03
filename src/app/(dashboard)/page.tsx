const stats = [
  { title: "Total Documents", value: "128", change: "+12 this month" },
  { title: "Processed Documents", value: "96", change: "75% completion" },
  { title: "AI Analyses", value: "84", change: "+8 this week" },
];

const recentDocuments = [
  { name: "Blood Test Report.pdf", type: "Laboratory Report", date: "Dec 02, 2026", status: "Processed" },
  { name: "Discharge Summary.pdf", type: "Medical Report", date: "Dec 01, 2026", status: "Processed" },
  { name: "Prescription.pdf", type: "Prescription", date: "Nov 29, 2026", status: "Pending" },
  { name: "MRI Results.pdf", type: "Imaging Report", date: "Nov 28, 2026", status: "Processed" },
];

export default function Home() {
  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900">
          Dashboard
        </h1>
        <p className="mt-2 text-slate-500">
          Welcome back! Here is an overview of your medical documents.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map((stat) => (
          <div
            key={stat.title}
            className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <p className="text-sm font-medium text-slate-500">
              {stat.title}
            </p>
            <p className="mt-3 text-3xl font-bold text-slate-900">
              {stat.value}
            </p>
            <p className="mt-2 text-sm text-emerald-600">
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

          <a
            href="/documents"
            className="text-sm font-medium text-blue-600 hover:text-blue-700"
          >
            View all
          </a>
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
              {recentDocuments.map((document) => (
                <tr key={document.name}>
                  <td className="px-6 py-4 font-medium text-slate-800">
                    {document.name}
                  </td>
                  <td className="px-6 py-4 text-slate-500">
                    {document.type}
                  </td>
                  <td className="px-6 py-4 text-slate-500">
                    {document.date}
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
      </section>
    </div>
  );
}