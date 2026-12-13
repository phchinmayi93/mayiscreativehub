export default function AdminOrdersPage() {
  return (
    <main className="min-h-screen bg-[#080E1C] p-8 text-white">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-3xl font-bold">Orders Management</h1>
        <p className="mt-3 text-gray-400">
          Manage customer orders and payment information.
        </p>

        <div className="mt-8 overflow-hidden rounded-xl border border-white/10 bg-[#171B2B]">
          <div className="border-b border-white/10 p-6">
            <h2 className="text-lg font-semibold">Customer Orders</h2>
            <p className="mt-2 text-sm text-gray-400">
              Order records will appear here once connected to the database.
            </p>
          </div>
          <div className="p-10 text-center text-gray-400">
            No orders to display yet.
          </div>
        </div>
      </div>
    </main>
  );
}
