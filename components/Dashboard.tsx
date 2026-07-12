
"use client";

import { useState } from "react";

export default function Dashboard() {
  const [invoices, setInvoices] = useState([
  {
    id: "INV-1001",
    client: "Acme Inc.",
    amount: "$2,500",
    status: "Pending",
  },
  {
    id: "INV-1002",
    client: "Nova LLC",
    amount: "$5,800",
    status: "Paid",
  },
  {
    id: "INV-1003",
    client: "Alpha Co.",
    amount: "$1,250",
    status: "Escrow",
  },
]);
const [isModalOpen, setIsModalOpen] = useState(false);

const [client, setClient] = useState("");

const [amount, setAmount] = useState("");

const [status, setStatus] = useState("Pending");
const [editingInvoiceId, setEditingInvoiceId] = useState<string | null>(null);
const [search, setSearch] = useState("");
const [filter, setFilter] = useState("All");
const [sortOrder, setSortOrder] = useState("Newest");
const createInvoice = () => {
  if (!client.trim() || !amount.trim()) {
    alert("Please fill in all fields.");
    return;
  }

  if (editingInvoiceId) {
  setInvoices(
    invoices.map((invoice) =>
      invoice.id === editingInvoiceId
        ? {
            ...invoice,
            client,
            amount,
            status,
          }
        : invoice
    )
  );

  setEditingInvoiceId(null);
} else {
  const newInvoice = {
    id: `INV-${1000 + invoices.length + 1}`,
    client,
    amount,
    status,
  };

  setInvoices([...invoices, newInvoice]);
}

  setClient("");
  setAmount("");
  setStatus("Pending");
  setIsModalOpen(false);
};
const deleteInvoice = (id: string) => {
  const confirmed = window.confirm(
    "Are you sure you want to delete this invoice?"
  );

  if (!confirmed) return;

  setInvoices(invoices.filter((invoice) => invoice.id !== id));
};
const editInvoice = (invoice: {
  id: string;
  client: string;
  amount: string;
  status: string;
}) => {
  setEditingInvoiceId(invoice.id);

  setClient(invoice.client);

  setAmount(invoice.amount);

  setStatus(invoice.status);

  setIsModalOpen(true);
};

const exportCSV = () => {
  const headers = ["Invoice", "Client", "Amount", "Status"];

  const rows = invoices.map((invoice) => [
    invoice.id,
    invoice.client,
    invoice.amount,
    invoice.status,
  ]);

  const csvContent = [headers, ...rows]
    .map((row) => row.join(","))
    .join("\n");

  const blob = new Blob([csvContent], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = "invoices.csv";
  link.click();

  URL.revokeObjectURL(url);
};
const filteredInvoices = [...invoices]
  .filter((invoice) => {
    const matchesSearch =
      invoice.client.toLowerCase().includes(search.toLowerCase()) ||
      invoice.id.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || invoice.status === filter;

    return matchesSearch && matchesFilter;
  })
  .sort((a, b) => {
    if (sortOrder === "Newest") {
      return b.id.localeCompare(a.id);
    }

    return a.id.localeCompare(b.id);
  });
  const statusColor = (status: string) => {
    switch (status) {
      case "Paid":
        return "bg-green-500/20 text-green-400";
      case "Escrow":
        return "bg-blue-500/20 text-blue-400";
      default:
        return "bg-yellow-500/20 text-yellow-400";
    }
  };
  const totalInvoices = invoices.length;

const paidInvoices = invoices.filter(
  (invoice) => invoice.status === "Paid"
).length;

const pendingInvoices = invoices.filter(
  (invoice) => invoice.status === "Pending"
).length;

const escrowInvoices = invoices.filter(
  (invoice) => invoice.status === "Escrow"
).length;
const totalAmount = invoices.reduce((total, invoice) => {
  const value = Number(invoice.amount.replace(/[$,]/g, ""));
  return total + value;
}, 0);
  

  return (

    <section className="bg-slate-950 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10 flex items-center justify-between">
          <div>
            <h2 className="text-4xl font-bold text-white">
              Invoice Dashboard
            </h2>

            <p className="mt-2 text-slate-400">
              Manage invoices and monitor payment status.
            </p>
          </div>

          <div className="flex items-center gap-4">
  <input
    type="text"
    placeholder="Search invoices..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none focus:border-blue-500"
  />

  <select
    value={filter}
    onChange={(e) => setFilter(e.target.value)}
    className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none focus:border-blue-500"
  >
    <option value="All">All</option>
    <option value="Pending">Pending</option>
    <option value="Paid">Paid</option>
    <option value="Escrow">Escrow</option>
  </select>
  <select
  value={sortOrder}
  onChange={(e) => setSortOrder(e.target.value)}
  className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none focus:border-blue-500"
>
  <option value="Newest">Newest</option>
  <option value="Oldest">Oldest</option>
</select>
<button
  onClick={exportCSV}
  className="rounded-xl border border-green-600 px-6 py-3 font-semibold text-green-400 hover:bg-green-600 hover:text-white transition"
>
  Export CSV
</button>

  <button
    onClick={() => setIsModalOpen(true)}
    className="rounded-xl bg-blue-600 px-6 py-3 font-semibold hover:bg-blue-700 transition"
  >
    + New Invoice
  </button>
</div>
        </div>
<div className="mb-10 grid gap-6 md:grid-cols-5"> 
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
    <p className="text-slate-400">Total Invoices</p>
    <h3 className="mt-2 text-4xl font-bold text-white">
      {totalInvoices}
    </h3>
  </div>

  <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
    <p className="text-slate-400">Paid</p>
    <h3 className="mt-2 text-4xl font-bold text-green-400">
      {paidInvoices}
    </h3>
  </div>

  <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
    <p className="text-slate-400">Pending</p>
    <h3 className="mt-2 text-4xl font-bold text-yellow-400">
      {pendingInvoices}
    </h3>
  </div>

  <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
  <p className="text-slate-400">Escrow</p>
  <h3 className="mt-2 text-4xl font-bold text-blue-400">
    {escrowInvoices}
  </h3>
</div>

<div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
  <p className="text-slate-400">Total Value</p>

  <h3 className="mt-2 text-4xl font-bold text-purple-400">
    ${totalAmount.toLocaleString()}
  </h3>
</div>

</div>

        <div className="overflow-hidden rounded-3xl border border-slate-800">
          <table className="w-full">
            <thead className="bg-slate-900">
              <tr>
                <th className="px-6 py-4 text-left text-slate-300">
                  Invoice
                </th>
                <th className="px-6 py-4 text-left text-slate-300">
                  Client
                </th>
                <th className="px-6 py-4 text-left text-slate-300">
                  Amount
                </th>
                <th className="px-6 py-4 text-left text-slate-300">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-slate-300">
  Actions
</th>
              </tr>
            </thead>

            <tbody>
              {filteredInvoices.map((invoice) => (
                <tr
                  key={invoice.id}
                  className="border-t border-slate-800 hover:bg-slate-900 transition"
                >
                  <td className="px-6 py-5 text-white">
                    {invoice.id}
                  </td>

                  <td className="px-6 py-5 text-slate-300">
                    {invoice.client}
                  </td>

                  <td className="px-6 py-5 text-slate-300">
                    {invoice.amount}
                  </td>

                  <td className="px-6 py-5">
                    <span
                      className={`rounded-full px-3 py-1 text-sm font-medium ${statusColor(
                        invoice.status
                      )}`}
                    >
                      {invoice.status}
                    </span>
                  </td>
                  <td className="px-6 py-5">
  <div className="flex gap-2">
    <button
  onClick={() => editInvoice(invoice)}
  className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold hover:bg-blue-700 transition"
>
  Edit
</button>

    <button
      onClick={() => deleteInvoice(invoice.id)}
      className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold hover:bg-red-700 transition"
    >
      Delete
    </button>
  </div>
</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {isModalOpen && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
    <div className="w-full max-w-md rounded-2xl bg-slate-900 p-6 border border-slate-700">
      <h2 className="text-2xl font-bold text-white">
        Create New Invoice
      </h2>

      <div className="mt-6 space-y-4">

  <input
    type="text"
    placeholder="Client Name"
    value={client}
    onChange={(e) => setClient(e.target.value)}
    className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-blue-500"
  />

  <input
    type="text"
    placeholder="Amount (e.g. $2,500)"
    value={amount}
    onChange={(e) => setAmount(e.target.value)}
    className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-blue-500"
  />

  <select
    value={status}
    onChange={(e) => setStatus(e.target.value)}
    className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-blue-500"
  >
    <option>Pending</option>
    <option>Paid</option>
    <option>Escrow</option>
  </select>

</div>

      <div className="mt-6 flex justify-end gap-3">
  <button
    onClick={() => setIsModalOpen(false)}
    className="rounded-lg border border-slate-600 px-5 py-2 font-semibold text-white hover:bg-slate-800 transition"
  >
    Cancel
  </button>

  <button
  onClick={createInvoice}
  className="rounded-lg bg-blue-600 px-5 py-2 font-semibold hover:bg-blue-700 transition"
>
  {editingInvoiceId ? "Save Changes" : "Create Invoice"}
</button>
</div>
    </div>
  </div>
)}
    </section>
  );
}