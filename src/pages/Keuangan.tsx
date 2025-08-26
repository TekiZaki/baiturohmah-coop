import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { formatIDR } from "../lib/utils";

export default function Keuangan() {
  const transactions = useQuery(api.transactions.get) ?? [];

  const summary = transactions.reduce(
    (acc, t) => ({
      income: acc.income + (t.income ?? 0),
      expense: acc.expense + (t.expense ?? 0),
    }),
    { income: 0, expense: 0 }
  );
  const totalBalance = summary.income - summary.expense;

  let runningBalance = 0;
  // Calculate running balance by reversing and iterating
  const transactionsWithBalance = [...transactions]
    .reverse()
    .map((t) => {
      const balanceAfter = runningBalance + (t.income ?? 0) - (t.expense ?? 0);
      runningBalance = balanceAfter;
      return { ...t, balance: balanceAfter };
    })
    .reverse();

  return (
    <div>
      <h2 className="text-3xl font-bold text-brand-green mb-6">
        Laporan Kas Umum
      </h2>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <h3 className="text-sm font-medium text-brand-gray">
            Total Pemasukan
          </h3>
          <p className="text-2xl font-semibold text-green-600">
            {formatIDR(summary.income)}
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <h3 className="text-sm font-medium text-brand-gray">
            Total Pengeluaran
          </h3>
          <p className="text-2xl font-semibold text-red-600">
            {formatIDR(summary.expense)}
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border-2 border-brand-green">
          <h3 className="text-sm font-medium text-brand-gray">Saldo Akhir</h3>
          <p className="text-2xl font-bold text-brand-green">
            {formatIDR(totalBalance)}
          </p>
        </div>
      </div>

      {/* Add Transaction Form would go here */}

      {/* Transaction Table */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-brand-gray-light">
            <tr>
              <th className="p-4 font-semibold">No</th>
              <th className="p-4 font-semibold">Tanggal</th>
              <th className="p-4 font-semibold">Nama</th>
              <th className="p-4 font-semibold">Keterangan</th>
              <th className="p-4 font-semibold text-right">Pemasukan</th>
              <th className="p-4 font-semibold text-right">Pengeluaran</th>
              <th className="p-4 font-semibold text-right">Saldo</th>
            </tr>
          </thead>
          <tbody>
            {transactionsWithBalance.map((t, index) => (
              <tr
                key={t._id}
                className="border-b border-brand-gray-light last:border-b-0 hover:bg-brand-beige transition-colors duration-200"
              >
                <td className="p-4">{index + 1}</td>
                <td className="p-4">
                  {new Date(t.date).toLocaleDateString("id-ID")}
                </td>
                <td className="p-4">{t.name}</td>
                <td className="p-4">{t.description}</td>
                <td className="p-4 text-right text-green-600">
                  {t.income ? formatIDR(t.income) : "-"}
                </td>
                <td className="p-4 text-right text-red-600">
                  {t.expense ? formatIDR(t.expense) : "-"}
                </td>
                <td className="p-4 text-right font-medium">
                  {formatIDR(t.balance)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
