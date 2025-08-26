import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { formatIDR } from "../lib/utils";
import { ProgressBar } from "../components/ProgressBar";

export default function Pinjaman() {
  const loans = useQuery(api.loans.get) ?? [];

  return (
    <div>
      <h2 className="text-3xl font-bold text-brand-green mb-6">
        Manajemen Pinjaman
      </h2>

      {/* Add Loan Form would go here */}

      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-brand-gray-light">
            <tr>
              <th className="p-4 font-semibold">No</th>
              <th className="p-4 font-semibold">Nama Anggota</th>
              <th className="p-4 font-semibold text-right">Jumlah Pinjaman</th>
              <th className="p-4 font-semibold">Angsuran</th>
              <th className="p-4 font-semibold text-right">Total Dibayar</th>
              <th className="p-4 font-semibold text-right">Sisa Pinjaman</th>
              <th className="p-4 font-semibold w-1/5">Progress</th>
            </tr>
          </thead>
          <tbody>
            {loans.map((loan, index) => {
              const progress = (loan.totalPaid / loan.loanAmount) * 100;
              return (
                <tr
                  key={loan._id}
                  className="border-b border-brand-gray-light last:border-b-0 hover:bg-brand-beige transition-colors duration-200"
                >
                  <td className="p-4">{index + 1}</td>
                  <td className="p-4 font-medium">{loan.name}</td>
                  <td className="p-4 text-right">
                    {formatIDR(loan.loanAmount)}
                  </td>
                  <td className="p-4 text-center">{loan.installments} bulan</td>
                  <td className="p-4 text-right text-green-600">
                    {formatIDR(loan.totalPaid)}
                  </td>
                  <td className="p-4 text-right text-red-600 font-semibold">
                    {formatIDR(loan.remainingBalance)}
                  </td>
                  <td className="p-4">
                    <ProgressBar value={progress} />
                    <span className="text-xs text-brand-gray mt-1 block">
                      {Math.round(progress)}% lunas
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
