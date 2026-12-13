
import { getCurrentUser } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function SettingsPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Settings
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          Manage your account and application preferences.
        </p>
      </div>

      <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-900">
            Profile
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Your account information.
          </p>
        </div>

        <div className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Email address
            </label>
            <div className="rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-700">
              {user.email}
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              User ID
            </label>
            <div className="rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 font-mono text-xs text-gray-500">
              {user.id}
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-gray-900">
          Security
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Account security settings.
        </p>

        <div className="mt-5 rounded-lg border border-dashed border-gray-300 p-5">
          <p className="text-sm font-medium text-gray-700">
            Password management
          </p>
          <p className="mt-1 text-sm text-gray-500">
            Password changes are not yet available.
          </p>
        </div>
      </section>

      <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-gray-900">
          Application
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          MedDocs AI application information.
        </p>

        <div className="mt-5 flex items-center justify-between">
          <span className="text-sm text-gray-600">Application</span>
          <span className="text-sm font-medium text-gray-900">
            MedDocs AI
          </span>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <span className="text-sm text-gray-600">Version</span>
          <span className="text-sm font-medium text-gray-900">
            1.0.0
          </span>
        </div>
      </section>
    </div>
  );
}
