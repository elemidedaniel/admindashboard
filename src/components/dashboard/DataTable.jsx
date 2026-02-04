import { MoreHorizontal } from "lucide-react";

const rows = [
  {
    name: "Solaris Sparkle",
    location: "Miami, Florida",
    quantity: 102,
    amount: 12500,
    status: "Active",
  },
  {
    name: "Crimson Dusk",
    location: "Denver, Colorado",
    quantity: 194,
    amount: 7850,
    status: "Inactive",
  },
  {
    name: "Indigo Zephyr",
    location: "Orlando, Florida",
    quantity: 143,
    amount: 16400,
    status: "Active",
  },
  {
    name: "Aurora Pulse",
    location: "Austin, Texas",
    quantity: 176,
    amount: 13200,
    status: "Active",
  },
];

const DataTable = () => {
  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-sm transition-colors">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-3">
        <div>
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100">
            Top Stores
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Stores with highest sales performance this month
          </p>
        </div>

        <button className="text-sm text-blue-600 bg-blue-100 dark:bg-blue-500/20 dark:text-blue-300 px-3 py-1.5 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-500/30 transition">
          Share
        </button>
      </div>

      {/* Table / Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {rows.map((row) => (
          <div
            key={row.name}
            className="
              bg-gray-50 dark:bg-gray-800 rounded-2xl p-4 sm:p-5
              flex flex-col
              justify-between
              shadow-sm transition-colors
              h-full
            "
          >
            <div className="space-y-3">
              {/* Left: Store */}
              <div className="flex items-center gap-3">
                <img
                  src={`https://i.pravatar.cc/40?u=${row.name}`}
                  alt={row.name}
                  className="w-10 h-10 rounded-full"
                />
                <div className="flex flex-col">
                  <p className="font-semibold text-gray-800 dark:text-gray-100">
                    {row.name}
                  </p>
                  <span
                    className={`text-xs font-medium ${
                      row.status === "Active"
                        ? "text-green-600 dark:text-green-300"
                        : "text-red-500 dark:text-red-300"
                    }`}
                  >
                    {row.status}
                  </span>
                </div>
              </div>

              {/* Location */}
              <div className="text-gray-600 dark:text-gray-300 text-sm">
                {row.location}
              </div>

              {/* Quantity with progress */}
              <div className="flex flex-col gap-1 w-full">
                <span className="font-medium text-gray-700 dark:text-gray-100">
                  {row.quantity}
                </span>
                <div className="w-full bg-gray-200 dark:bg-gray-700 h-1.5 rounded-full">
                  <div
                    className="bg-blue-500 dark:bg-blue-400 h-1.5 rounded-full"
                    style={{ width: `${row.quantity / 2}%` }}
                  />
                </div>
              </div>

              {/* Amount */}
              <div className="font-semibold text-gray-800 dark:text-gray-100">
                ${row.amount.toLocaleString()}
              </div>
            </div>

            {/* Action button */}
            <div className="flex justify-end mt-4">
              <button className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition">
                <MoreHorizontal size={18} className="text-gray-500 dark:text-gray-300" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DataTable;
