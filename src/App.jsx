export const App = () => {
  return (
    <>
      <div className="min-h-screen bg-slate-50 text-slate-800">
        <header className="border-b border-slate-200 bg-white">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-5 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
              <div className="flex items-center h-11 w-11 justify-center bg-indigo-600 text-white rounded-xl text-xl">
                ₹
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900">Expense<span className="text-indigo-600">Track</span></h1>
                <p className="text-slate-500 text-xs">Manage Your Money Smarter.</p>
              </div>
            </div>
            <div className="flex items-center justify-between gap-4">
              <button className="hidden border border-slate-200 rounded-lg text-slate-900 font-medium px-4 py-2 text-sm sm:block">
                November 2026
              </button>
              <div className="bg-indigo-100 text-indigo-700 rounded p-3 rounded-full h-10 w-10 flex justify-center items-center">
                U
              </div>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">

          {/* Welcome Section */}
          <section className="flex items-center justify-between gap-3 mb-5">
            <div className="flex flex-col">
              <h2 className="text-slate-900 text-2xl font-bold">Dashboard Overview</h2>
              <p className="text-sm sm:text-base">Here's what's happening with your money.</p>
            </div>
            <div className="bg-indigo-600 px-4 py-3 rounded-lg shadow-sm transition hover:bg-indigo-700">
              <button className="text-white text-sm sm:text-base">+ Add Transaction</button>
            </div>
          </section>

          {/* Summary Cards */}
          <section className="mb-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="bg-indigo-600 text-white p-5 rounded-2xl">
              <div className="flex justify-between items-center mb-5">
                <h2>Total Balance</h2>
                <p className="bg-white/15 rounded-xl px-4 py-3">₹</p>
              </div>
              <div className="text-4xl font-bold mb-5">
                ₹25,000
              </div>
              <div className="mb-3">
                Your available balance
              </div>
            </div>
            <div className="bg-white text-black p-5 rounded-2xl border border-gray-300">
              <div className="flex justify-between items-center mb-5">
                <h2>Total Income</h2>
                <p className="bg-emerald-50 text-emerald-600 rounded-xl px-4 py-3">↗</p>
              </div>
              <div className="text-4xl font-bold mb-5">
                ₹25,000
              </div>
              <div className="mb-3 text-emerald-600">
                + Income received
              </div>
            </div>
            <div className="bg-white text-black p-5 rounded-2xl border border-gray-300">
              <div className="flex justify-between items-center mb-5">
                <h2>Total Expenses</h2>
                <p className="bg-rose-50 rounded-xl text-rose-600 px-4 py-3">↘</p>
              </div>
              <div className="text-4xl font-bold mb-5">
                ₹15,000
              </div>
              <div className="mb-3 text-rose-600">
                Expenses this month
              </div>
            </div>
          </section>

          {/* Main Dashboard Content */}
          <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 p-6 shadow-sm bg-white lg:col-span-1">
              <div>
                <h2 className="font-bold text-xl text-black mb-2">Add Transaction</h2>
                <p className="text-gray-700 text-base">Record Your Income & Expenses</p>
              </div>
              <form className="mt-6 space-y-5">
                <div>
                  <label className="mb-2 text-black text-base font-bold">
                    Transaction Type
                  </label>
                  <div className="grid grid-cols-2 gap-4 mt-3">
                    <button className="bg-emerald-100 border border-emerald-600 text-emerald-700 p-3 rounded-xl cursor-pointer">
                      + Income
                    </button>
                    <button className="bg-white border border-gray-500 p-3 rounded-xl cursor-pointer">
                      - Expense
                    </button>
                  </div>
                </div>
                <div>
                  <label className="mb-2 text-black text-base font-bold">
                    Transaction Title
                  </label>
                  <div className="mt-2 border border-gray-500 p-3 rounded-xl cursor-pointer">
                    <input type="text" placeholder="e.g Grocery Shopping" className="outline-none w-full cursor-pointer" />
                  </div>
                </div>
                <div>
                  <label className="mb-2 text-black text-base font-bold">
                    Amount (₹)
                  </label>
                  <div className="mt-2 border border-gray-500 p-3 rounded-xl cursor-pointer">
                    <input type="number" placeholder="Enter amount" className="outline-none w-full cursor-pointer" />
                  </div>
                </div>
                <div>
                  <label className="mb-2 text-black text-base font-bold">
                    Category
                  </label>
                  <select className="w-full rounded-xl border border-gray-500 p-3 mt-2 text-sm outline-none cursor-pointer">
                    <option>Select Category</option>
                    <option>Salary</option>
                    <option>Food</option>
                    <option>Shopping</option>
                    <option>Travel</option>
                    <option>Bills</option>
                    <option>Entertainment</option>
                    <option>Freelance</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="mb-2 text-black text-base font-bold">
                    Date
                  </label>
                  <div className="mt-2 border border-gray-500 p-3 rounded-xl cursor-pointer">
                    <input type="date" className="outline-none w-full cursor-pointer" />
                  </div>
                </div>
                <div className="text-center bg-indigo-600 p-3 rounded-xl cursor-pointer">
                  <button className="text-white cursor-pointer">Save Transaction</button>
                </div>
              </form>
            </div>

            <div className="bg-white shadow-sm lg:col-span-2 border-slate-200 rounded-2xl p-6">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <h3 className="text-black text-xl font-bold">Recent Transactions</h3>
                  <p className="text-slate-500 text-sm mt-1">Your Latest Finacial Activity</p>
                </div>
                <div>
                  <button className="text-indigo-700 font-medium">View All</button>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row mt-6 gap-3">
              <input type="text" className="min-w-0 border outline-none flex-1 p-2 border-slate-500 rounded-xl" placeholder="Search Transactions"/>
              <select className="flex-none border outline-none flex-none p-2 border-slate-500 rounded-xl">
                <option>All Categories</option>
                <option>Food</option>
                <option>Travel</option>
                <option>Shopping</option>
                <option>Cash</option>
                <option>Investments</option>
              </select>
              </div>
              <div className="flex mt-5 gap-3 flex-wrap">
                <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-xs font-semibold">All</button>
                <button className="bg-slate-100 text-slate-600 px-4 py-2 rounded-lg text-xs font-semibold">Income</button>
                <button className="bg-slate-100 text-slate-600 px-4 py-2 rounded-lg text-xs font-semibold">Expense</button>
              </div>
            </div>
          </section>
        </main>
      </div>
    </>
  )
}