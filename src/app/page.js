"use client";

import { useState } from "react";

export default function Home() {
  const [activePage, setActivePage] = useState("Dashboard");

  const menu = [
    "Dashboard",
    "Transactions",
    "Cash Flow",
    "AI Insights",
    "Reports",
    "Settings",
  ];

  const transactions = [
    { name: "Client Payment", category: "Income", date: "17 Dec 2026", amount: "+₹25,000", status: "Completed" },
    { name: "Office Rent", category: "Expense", date: "16 Dec 2026", amount: "-₹12,000", status: "Completed" },
    { name: "Website Project", category: "Income", date: "15 Dec 2026", amount: "+₹18,500", status: "Pending" },
    { name: "Software Subscription", category: "Expense", date: "14 Dec 2026", amount: "-₹2,500", status: "Completed" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 md:flex">

      {/* Sidebar */}
      <aside className="w-full bg-slate-950 p-6 text-white md:min-h-screen md:w-64">
        <h1 className="text-2xl font-bold text-emerald-400">
          CashBridge<span className="text-white"> AI</span>
        </h1>

        <p className="mt-2 text-xs text-slate-400">
          Smart Finance Management
        </p>

        <nav className="mt-10 space-y-2">
          {menu.map((item) => (
            <button
              key={item}
              onClick={() => setActivePage(item)}
              className={`w-full rounded-lg px-4 py-3 text-left transition ${
                activePage === item
                  ? "bg-emerald-500 text-white"
                  : "text-slate-300 hover:bg-slate-800"
              }`}
            >
              {item}
            </button>
          ))}
        </nav>

        <div className="mt-12 rounded-xl bg-slate-900 p-4">
          <p className="text-sm font-semibold">CashBridge AI</p>
          <p className="mt-2 text-xs text-slate-400">
            Your financial decisions, made smarter.
          </p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-5 md:p-8">

        {/* Header */}
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm text-slate-500">Welcome back!</p>
            <h2 className="text-2xl font-bold">{activePage}</h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="rounded-full bg-emerald-100 px-4 py-2 text-sm font-medium text-emerald-700">
              ● Business Account
            </span>
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 font-bold text-white">
              J
            </div>
          </div>
        </header>

        {/* Dashboard Overview */}
        <section className="mt-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-bold">Financial Overview</h3>
              <p className="text-sm text-slate-500">
                Your business financial summary
              </p>
            </div>

            <button className="rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-slate-700">
              + Add Transaction
            </button>
          </div>

          {/* Summary Cards */}
          <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <p className="text-sm text-slate-500">Total Balance</p>
              <h3 className="mt-3 text-2xl font-bold">₹2,45,000</h3>
              <p className="mt-2 text-sm text-emerald-600">↑ 12.5% this month</p>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <p className="text-sm text-slate-500">Total Income</p>
              <h3 className="mt-3 text-2xl font-bold">₹85,000</h3>
              <p className="mt-2 text-sm text-emerald-600">↑ 8.2% this month</p>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <p className="text-sm text-slate-500">Total Expenses</p>
              <h3 className="mt-3 text-2xl font-bold">₹32,500</h3>
              <p className="mt-2 text-sm text-red-500">↓ 4.3% this month</p>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <p className="text-sm text-slate-500">Net Profit</p>
              <h3 className="mt-3 text-2xl font-bold">₹52,500</h3>
              <p className="mt-2 text-sm text-emerald-600">↑ 15.8% this month</p>
            </div>

          </div>
        </section>

        {/* Cash Flow and AI Insights */}
        <section className="mt-8 grid gap-6 lg:grid-cols-3">

          <div className="rounded-2xl bg-white p-6 shadow-sm lg:col-span-2">
            <h3 className="text-lg font-bold">Cash Flow Overview</h3>
            <p className="mt-1 text-sm text-slate-500">
              Income vs Expenses
            </p>

            <div className="mt-8 flex h-52 items-end justify-around gap-4 border-b border-slate-200 pb-2">

              {[65, 85, 50, 95, 70, 100].map((height, index) => (
                <div key={index} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                  <div className="flex h-full w-full items-end justify-center gap-1">
                    <div
                      className="w-5 rounded-t-md bg-emerald-500"
                      style={{ height: `${height}%` }}
                    ></div>
                    <div
                      className="w-5 rounded-t-md bg-orange-400"
                      style={{ height: `${height * 0.55}%` }}
                    ></div>
                  </div>
                  <span className="text-xs text-slate-500">
                    {["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][index]}
                  </span>
                </div>
              ))}

            </div>

            <div className="mt-5 flex gap-6 text-sm">
              <span className="text-emerald-600">● Income</span>
              <span className="text-orange-500">● Expenses</span>
            </div>
          </div>

          {/* AI Insights */}
          <div className="rounded-2xl bg-gradient-to-br from-slate-950 to-emerald-950 p-6 text-white">
            <div className="flex items-center gap-2">
              <span className="text-2xl">✦</span>
              <h3 className="text-lg font-bold">AI Financial Insights</h3>
            </div>

            <p className="mt-5 text-sm leading-6 text-slate-300">
              Your business income is higher than your expenses this month.
              Your current cash position appears positive based on the sample data.
            </p>

            <div className="mt-6 rounded-xl bg-white/10 p-4">
              <p className="text-sm font-semibold text-emerald-300">
                Smart Suggestion
              </p>
              <p className="mt-2 text-sm text-slate-200">
                Review recurring expenses and maintain an emergency cash reserve.
              </p>
            </div>

            <button
              onClick={() => setActivePage("AI Insights")}
              className="mt-6 w-full rounded-lg bg-emerald-500 py-3 font-semibold hover:bg-emerald-400"
            >
              Explore AI Insights →
            </button>
          </div>

        </section>

        {/* Recent Transactions */}
        <section className="mt-8 rounded-2xl bg-white p-6 shadow-sm">

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-bold">Recent Transactions</h3>
              <p className="text-sm text-slate-500">
                Your latest business activities
              </p>
            </div>

            <button
              onClick={() => setActivePage("Transactions")}
              className="text-sm font-semibold text-emerald-600"
            >
              View All →
            </button>
          </div>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead>
                <tr className="border-b text-slate-500">
                  <th className="pb-4 font-medium">Transaction</th>
                  <th className="pb-4 font-medium">Category</th>
                  <th className="pb-4 font-medium">Date</th>
                  <th className="pb-4 font-medium">Amount</th>
                  <th className="pb-4 font-medium">Status</th>
                </tr>
              </thead>

              <tbody>
                {transactions.map((item, index) => (
                  <tr key={index} className="border-b last:border-0">
                    <td className="py-4 font-semibold">{item.name}</td>
                    <td className="py-4">{item.category}</td>
                    <td className="py-4 text-slate-500">{item.date}</td>
                    <td className={`py-4 font-semibold ${
                      item.amount.startsWith("+")
                        ? "text-emerald-600"
                        : "text-red-500"
                    }`}>
                      {item.amount}
                    </td>
                    <td className="py-4">
                      <span className={`rounded-full px-3 py-1 text-xs ${
                        item.status === "Completed"
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-orange-100 text-orange-700"
                      }`}>
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>

            </table>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-8 border-t border-slate-200 py-5 text-center text-sm text-slate-500">
          © 2026 CashBridge AI. Smart Finance Management.
        </footer>

      </main>
    </div>
  );
} 