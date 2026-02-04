import { TrendingUp, TrendingDown, Users, ShoppingCart } from "lucide-react";

const insights = [
  {
    label: "Store Sell Ratio",
    value: "82%",
    trend: "up",
    icon: <TrendingUp size={18} />,
    progress: 82,
  },
  {
    label: "Top Item Sold",
    value: "Pro Plan",
    trend: "up",
    icon: <ShoppingCart size={18} />,
    progress: 65,
  },
  {
    label: "Active Users",
    value: "1,024",
    trend: "down",
    icon: <Users size={18} />,
    progress: 40,
  },
];

const Insights = () => {
  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-sm transition-colors">
      {/* Header */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100">
          Performance Insights
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Key metrics and trends across your stores
        </p>
      </div>

      {/* Insights */}
      <div className="space-y-4">
        {insights.map(({ label, value, trend, icon, progress }) => (
          <div
            key={label}
            className="
              bg-gray-50 dark:bg-gray-800
              hover:bg-gray-100 dark:hover:bg-gray-700
              transition rounded-xl p-4
            "
          >
            <div className="flex items-center justify-between mb-2">
              {/* Left */}
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-200 rounded-lg">
                  {icon}
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-300">{label}</p>
              </div>

              {/* Trend */}
              <div
                className={`flex items-center gap-1 text-xs font-medium ${
                  trend === "up"
                    ? "text-green-600 dark:text-green-300"
                    : "text-red-500 dark:text-red-300"
                }`}
              >
                {trend === "up" ? (
                  <TrendingUp size={14} />
                ) : (
                  <TrendingDown size={14} />
                )}
                {trend === "up" ? "+12%" : "-8%"}
              </div>
            </div>

            {/* Value */}
            <p className="text-xl font-semibold text-gray-800 dark:text-gray-100 mb-2">
              {value}
            </p>

            {/* Progress */}
            <div className="w-full bg-gray-200 dark:bg-gray-700 h-1.5 rounded-full">
              <div
                className="bg-blue-500 dark:bg-blue-400 h-1.5 rounded-full"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Insights;
