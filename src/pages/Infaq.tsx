import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { formatIDR } from "../lib/utils";
import { useState, useMemo } from "react";
import type { Doc } from "../../convex/_generated/dataModel";

export default function Infaq() {
  const allInfaq: Doc<"infaq">[] = useQuery(api.infaq.get) ?? [];

  // Create a dynamic list of months from the data for the filter
  const availableMonths = useMemo(() => {
    const monthSet = new Set(
      allInfaq.map((item) => {
        const date = new Date(item.date);
        return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`; // YYYY-MM format
      })
    );
    return Array.from(monthSet);
  }, [allInfaq]);

  const [selectedMonth, setSelectedMonth] = useState(availableMonths[0] || "");

  // Filter data and calculate summaries for the selected month
  const { filteredData, summary } = useMemo(() => {
    const data = allInfaq.filter((item) => item.date.startsWith(selectedMonth));
    const totals = data.reduce(
      (acc, t) => {
        if (t.type === "Pemasukan") acc.income += t.amount;
        if (t.type === "Pengeluaran") acc.expense += t.amount;
        return acc;
      },
      { income: 0, expense: 0 }
    );
    return {
      filteredData: data,
      summary: { ...totals, balance: totals.income - totals.expense },
    };
  }, [allInfaq, selectedMonth]);

  return (
    <div>
      <h2 className="text-3xl font-bold text-brand-green mb-6">
        Laporan Dana Infaq
      </h2>

      {/* Filter & Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
        <div className="lg:col-span-1 bg-white p-4 rounded-lg shadow-sm">
          <label
            htmlFor="month-filter"
            className="block text-sm font-medium text-brand-gray mb-2"
          >
            Pilih Bulan Laporan
          </label>
          <select
            id="month-filter"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="w-full bg-brand-gray-light border border-gray-300 text-brand-gray rounded-lg p-2.5"
          >
            {availableMonths.map((month) => (
              <option key={month} value={month}>
                {new Date(month + "-02").toLocaleString("id-ID", {
                  month: "long",
                  year: "numeric",
                })}
              </option>
            ))}
          </select>
        </div>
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
          <h3 className="text-sm font-medium text-brand-gray">
            Saldo Bulan Ini
          </h3>
          <p className="text-2xl font-bold text-brand-green">
            {formatIDR(summary.balance)}
          </p>
        </div>
      </div>

      {/* Infaq Table */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-brand-gray-light">
            <tr>
              <th className="p-4 font-semibold">Tanggal</th>
              <th className="p-4 font-semibold">Keterangan</th>
              <th className="p-4 font-semibold">Dari/Untuk</th>
              <th className="p-4 font-semibold text-right">Jumlah</th>
              <th className="p-4 font-semibold text-center">Jenis</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map((item) => (
              <tr
                key={item._id}
                className="border-b border-brand-gray-light last:border-b-0 hover:bg-brand-beige transition-colors duration-200"
              >
                <td className="p-4">
                  {new Date(item.date).toLocaleDateString("id-ID")}
                </td>
                <td className="p-4">{item.description}</td>
                <td className="p-4">{item.name || "-"}</td>
                <td
                  className={`p-4 text-right font-medium ${
                    item.type === "Pemasukan"
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  {formatIDR(item.amount)}
                </td>
                <td className="p-4 text-center">
                  <span
                    className={`px-2 py-1 text-xs font-semibold rounded-full ${
                      item.type === "Pemasukan"
                        ? "bg-green-100 text-green-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {item.type}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredData.length === 0 && (
          <p className="text-center p-8 text-brand-gray">
            Tidak ada data infaq untuk bulan yang dipilih.
          </p>
        )}
      </div>
    </div>
  );
}
