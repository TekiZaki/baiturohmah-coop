import { useState } from "react";
import Keuangan from "./pages/Keuangan"; // Income & Expenses
import Pinjaman from "./pages/Pinjaman"; // Loans
import Simpanan from "./pages/Simpanan"; // Savings
import Infaq from "./pages/Infaq"; // Charity

const TABS = ["Kas Umum", "Pinjaman", "Simpanan", "Infaq"];

export default function App() {
  const [activeTab, setActiveTab] = useState(TABS[0]);

  const renderContent = () => {
    switch (activeTab) {
      case "Kas Umum":
        return <Keuangan />;
      case "Pinjaman":
        return <Pinjaman />;
      case "Simpanan":
        return <Simpanan />;
      case "Infaq":
        return <Infaq />;
      default:
        return <Keuangan />;
    }
  };

  return (
    <div className="flex min-h-screen bg-brand-beige">
      <nav className="w-64 bg-brand-green p-6 text-white">
        <h1 className="text-2xl font-bold mb-8">Koperasi Baiturohmah</h1>
        <ul>
          {TABS.map((tab) => (
            <li key={tab}>
              <button
                onClick={() => setActiveTab(tab)}
                className={`w-full text-left p-3 rounded-lg transition-all duration-200 ${
                  activeTab === tab
                    ? "bg-brand-accent text-brand-green font-semibold"
                    : "hover:bg-white/10"
                }`}
              >
                {tab}
              </button>
            </li>
          ))}
        </ul>
      </nav>
      <main className="flex-1 p-8 overflow-auto">{renderContent()}</main>
    </div>
  );
}
