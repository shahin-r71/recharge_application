"use client";
import { useEffect, useState } from "react";

type Beneficiary = {
  id: string;
  alias: string;
  operatorId: string;
  msisdn: string;
  createdAt: string;
  updatedAt: string;
};

export default function BeneficiariesPage() {
  const [items, setItems] = useState<Beneficiary[]>([]);
  const [alias, setAlias] = useState("");
  const [operatorId, setOperatorId] = useState("GRAMEENPHONE");
  const [msisdn, setMsisdn] = useState("");
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    const res = await fetch("/api/beneficiaries", { credentials: "include" });
    const j = await res.json();
    if (res.ok && j.success) setItems(j.data);
    else setError(j?.error?.message || "Failed to load");
  };

  useEffect(() => {
    load();
  }, []);

  const add = async () => {
    setError(null);
    const res = await fetch("/api/beneficiaries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ alias, operatorId, msisdn }),
    });
    const j = await res.json();
    if (res.status === 201 && j.success) {
      setItems([j.data, ...items]);
      setAlias("");
      setMsisdn("");
    } else setError(j?.error?.message || "Create failed");
  };

  const update = async (id: string, newAlias: string) => {
    setError(null);
    const res = await fetch(`/api/beneficiaries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ alias: newAlias }),
    });
    const j = await res.json();
    if (res.ok && j.success)
      setItems(items.map((i) => (i.id === id ? j.data : i)));
    else setError(j?.error?.message || "Update failed");
  };

  const remove = async (id: string) => {
    setError(null);
    const res = await fetch(`/api/beneficiaries/${id}`, {
      method: "DELETE",
      credentials: "include",
    });
    const j = await res.json();
    if (res.ok && j.success) setItems(items.filter((i) => i.id !== id));
    else setError(j?.error?.message || "Delete failed");
  };

  return (
    <main className="max-w-3xl mx-auto mt-8 px-4 sm:px-6 font-sans">
      <div className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow-md border border-gray-100 dark:border-gray-800">
        <div className="mb-4">
          <h1 className="text-2xl font-semibold">Beneficiaries</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Save frequent MSISDNs for quick recharges.
          </p>
        </div>

        <section
          className="grid gap-3 grid-cols-1 sm:grid-cols-[1fr_160px] items-center"
          aria-labelledby="add-beneficiary"
        >
          <label className="sm:col-span-2 block">
            <input
              id="alias"
              className="w-full p-2.5 border rounded-lg bg-white dark:bg-slate-800 border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-4 focus:ring-violet-100 dark:focus:ring-violet-900"
              placeholder="Alias"
              value={alias}
              onChange={(e) => setAlias(e.target.value)}
            />
          </label>

          <select
            value={operatorId}
            onChange={(e) => setOperatorId(e.target.value)}
            aria-label="Operator"
            className="w-full p-2.5 border rounded-lg bg-white dark:bg-slate-800 border-gray-200 dark:border-gray-700"
          >
            <option value="GRAMEENPHONE">Grameenphone</option>
            <option value="ROBI">Robi</option>
            <option value="BANGLALINK">Banglalink</option>
            <option value="TELETALK">Teletalk</option>
          </select>

          <input
            className="w-full p-2.5 border rounded-lg bg-white dark:bg-slate-800 border-gray-200 dark:border-gray-700"
            placeholder="MSISDN (01XXXXXXXXX)"
            value={msisdn}
            onChange={(e) => setMsisdn(e.target.value)}
          />

          <div className="sm:col-span-2">
            <button
              className="w-full bg-violet-600 hover:bg-violet-700 text-white font-semibold py-2 px-4 rounded-lg"
              onClick={add}
              aria-label="Add beneficiary"
            >
              Add beneficiary
            </button>
          </div>

          {error && <p className="text-red-600 mt-2 sm:col-span-2">{error}</p>}
        </section>

        <ul className="mt-4 space-y-3" aria-live="polite">
          {items.map((i) => (
            <li
              key={i.id}
              className="flex justify-between items-center p-3 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700"
            >
              <div>
                <div className="font-semibold">{i.alias}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  {i.operatorId} — {i.msisdn}
                </div>
              </div>

              <div className="flex items-center">
                <button
                  className="px-2 py-1 rounded-md border text-sm hover:bg-gray-50 dark:hover:bg-slate-700"
                  onClick={() =>
                    update(i.id, prompt("New alias", i.alias) || i.alias)
                  }
                >
                  Edit
                </button>
                <button
                  className="ml-2 px-2 py-1 rounded-md border border-red-200 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
                  onClick={() => remove(i.id)}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
