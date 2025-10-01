"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const [nextPath, setNextPath] = useState<string>("/beneficiaries");

  // read query param on client only to avoid using useSearchParams during prerender
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const p = params.get("next");
      if (p) setNextPath(p);
    } catch (e) {
      // ignore in non-browser environments
    }
  }, []);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ email }),
    });
    if (!res.ok) {
      const j = await res.json().catch(() => null);
      setError(j?.error?.message || "Login failed");
      return;
    }
    router.push(nextPath);
  };

  return (
    <main className="max-w-sm mx-auto mt-12 px-4 sm:px-6 font-sans">
      <div className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
        <h1 className="text-2xl font-semibold mb-4">Login</h1>

        <form onSubmit={onSubmit} className="space-y-3">
          <label className="block">
            <span className="sr-only">Email</span>
            <input
              type="email"
              placeholder="Email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-2.5 border rounded-lg bg-white dark:bg-slate-800 border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-4 focus:ring-violet-100 dark:focus:ring-violet-900"
            />
          </label>

          {error && <p className="text-red-600 text-sm">{error}</p>}

          <button
            type="submit"
            className="w-full bg-violet-600 hover:bg-violet-700 text-white font-semibold py-2 px-4 rounded-lg"
          >
            Continue
          </button>
        </form>
      </div>
    </main>
  );
}
