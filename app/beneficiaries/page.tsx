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
    <main
      style={{ maxWidth: 720, margin: "32px auto", fontFamily: "system-ui" }}
    >
      <h1>Beneficiaries</h1>
      <section style={{ display: "grid", gap: 8, maxWidth: 480 }}>
        <input
          placeholder="Alias"
          value={alias}
          onChange={(e) => setAlias(e.target.value)}
        />
        <select
          value={operatorId}
          onChange={(e) => setOperatorId(e.target.value)}
        >
          <option value="GRAMEENPHONE">Grameenphone</option>
          <option value="ROBI">Robi</option>
          <option value="BANGLALINK">Banglalink</option>
          <option value="TELETALK">Teletalk</option>
        </select>
        <input
          placeholder="MSISDN (01XXXXXXXXX)"
          value={msisdn}
          onChange={(e) => setMsisdn(e.target.value)}
        />
        <button onClick={add}>Add</button>
        {error && <p style={{ color: "red" }}>{error}</p>}
      </section>

      <ul>
        {items.map((i) => (
          <li key={i.id} style={{ marginTop: 12 }}>
            <b>{i.alias}</b> — {i.operatorId} — {i.msisdn}
            <button
              onClick={() =>
                update(i.id, prompt("New alias", i.alias) || i.alias)
              }
              style={{ marginLeft: 8 }}
            >
              Edit
            </button>
            <button onClick={() => remove(i.id)} style={{ marginLeft: 8 }}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}
