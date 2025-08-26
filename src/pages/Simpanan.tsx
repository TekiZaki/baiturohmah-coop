import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { formatIDR } from "../lib/utils";
import { useState } from "react";

export default function Simpanan() {
  const [typeFilter, setTypeFilter] = useState<"Semua" | "Wajib" | "Sukarela">(
    "Semua"
  );
  const savings =
    useQuery(api.savings.get, {
      type: typeFilter === "Semua" ? undefined : typeFilter,
    }) ?? [];

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-brand-green">
          Manajemen Simpanan
        </h2>
        {/* Add Savings Form button would go here */}
      </div>

      {/* Filter Controls */}
      <div className="mb-6 flex items-center gap-4 bg-white p-4 rounded-lg shadow-sm">
        <label htmlFor="type-filter" className="font-medium text-brand-gray">
          Tipe Simpanan:
        </label>
        <select
          id="type-filter"
          value={typeFilter}
          onChange={(e) =>
            setTypeFilter(e.target.value as "Semua" | "Wajib" | "Sukarela")
          }
          className="bg-brand-gray-light border border-gray-300 text-brand-gray text-sm rounded-lg focus:ring-brand-green focus:border-brand-green block p-2.5"
        >
          <option value="Semua">Semua</option>
          <option value="Wajib">Wajib</option>
          <option value="Sukarela">Sukarela</option>
        </select>
      </div>

      {/* Savings Table */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-brand-gray-light">
            <tr>
              <th className="p-4 font-semibold">No</th>
              <th className="p-4 font-semibold">Nama Anggota</th>
              <th className="p-4 font-semibold">Bulan</th>
              <th className="p-4 font-semibold">Tipe</th>
              <th className="p-4 font-semibold text-right">Jumlah</th>
              <th className="p-4 font-semibold">Catatan</th>
            </tr>
          </thead>
          <tbody>
            {savings.map((item, index) => (
              <tr
                key={item._id}
                className="border-b border-brand-gray-light last:border-b-0 hover:bg-brand-beige transition-colors duration-200"
              >
                <td className="p-4">{index + 1}</td>
                <td className="p-4 font-medium">{item.name}</td>
                <td className="p-4">{item.month}</td>
                <td className="p-4">
                  <span
                    className={`px-2 py-1 text-xs font-semibold rounded-full ${
                      item.type === "Wajib"
                        ? "bg-blue-100 text-blue-800"
                        : "bg-green-100 text-green-800"
                    }`}
                  >
                    {item.type}
                  </span>
                </td>
                <td className="p-4 text-right font-semibold text-brand-green">
                  {formatIDR(item.amount)}
                </td>
                <td className="p-4 text-sm text-brand-gray">
                  {item.notes || "-"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {savings.length === 0 && (
          <p className="text-center p-8 text-brand-gray">
            Tidak ada data simpanan yang cocok.
          </p>
        )}
      </div>
    </div>
  );
}
