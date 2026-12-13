export default function AdminDashboardPage() {
  return (
    <main className="min-h-screen bg-[#080E1C] p-8 text-white">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <p className="mt-3 text-gray-400">
          Welcome to Mayi's Creative Hub administration.
        </p>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-xl border border-white/10 bg-[#171B2B] p-6">
            <h2 className="text-lg font-semibold">Products</h2>
            <p className="mt-2 text-sm text-gray-400">
              Manage your digital products.
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#171B2B] p-6">
            <h2 className="text-lg font-semibold">Orders</h2>
            <p className="mt-2 text-sm text-gray-400">
              View customer orders.
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#171B2B] p-6">
            <h2 className="text-lg font-semibold">Courses</h2>
            <p className="mt-2 text-sm text-gray-400">
              Manage learning courses.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
