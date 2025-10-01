import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-slate-900">
      <div className="w-full max-w-4xl px-6 py-12">
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-md border border-gray-100 dark:border-gray-700">
          <div className="sm:flex sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-extrabold">Recharge Application</h1>
              <p className="mt-2 text-gray-600 dark:text-gray-300 text-lg">
                Manage mobile recharges, save frequent numbers, and top up in
                seconds.
              </p>

              <div className="mt-4 flex flex-col sm:flex-row sm:items-center gap-3">
                <Link
                  href="/login"
                  className="inline-block bg-violet-600 hover:bg-violet-700 text-white font-semibold px-4 py-2 rounded-lg"
                >
                  Log in
                </Link>

                <Link
                  href="/login?next=/beneficiaries"
                  className="inline-block text-violet-600 hover:underline px-4 py-2 rounded-lg"
                >
                  View beneficiaries
                </Link>
              </div>
            </div>

            <div className="mt-6 sm:mt-0 text-sm text-gray-500 dark:text-gray-400">
              <p className="mb-2 font-semibold">Quick overview</p>
              <ul className="space-y-1">
                <li>• Save aliases for frequent numbers</li>
                <li>• One-click recharges</li>
                <li>• Secure email-based login</li>
              </ul>
            </div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="p-4 bg-slate-50 dark:bg-slate-900 rounded-lg border border-slate-100 dark:border-slate-700">
              <div className="text-2xl">💾</div>
              <h3 className="font-semibold mt-2">Save beneficiaries</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                Store aliases and operators for faster checkouts.
              </p>
            </div>

            <div className="p-4 bg-slate-50 dark:bg-slate-900 rounded-lg border border-slate-100 dark:border-slate-700">
              <div className="text-2xl">⚡</div>
              <h3 className="font-semibold mt-2">Fast recharges</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                Top up numbers quickly with a simple flow.
              </p>
            </div>

            <div className="p-4 bg-slate-50 dark:bg-slate-900 rounded-lg border border-slate-100 dark:border-slate-700">
              <div className="text-2xl">🔒</div>
              <h3 className="font-semibold mt-2">Secure</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                Email-based authentication and server-side APIs.
              </p>
            </div>
          </div>

          <footer className="mt-8 text-xs text-gray-500 dark:text-gray-400">
            Built for quick mobile recharges. This is a demo app — do not use
            with production credentials.
          </footer>
        </div>
      </div>
    </main>
  );
}
