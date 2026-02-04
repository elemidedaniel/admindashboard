import {
  DollarSign,
  TrendingUp,
  Users,
  CreditCard,
} from "lucide-react";

const stats = [
  {
    label: "Total Revenue",
    value: "$242.6K",
    icon: DollarSign,
    bg: "bg-purple-100 text-purple-600 dark:bg-purple-900/40 dark:text-purple-200",
  },
  {
    label: "Avg Revenue",
    value: "$17.3K",
    icon: TrendingUp,
    bg: "bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-200",
  },
  {
    label: "Conversion Rate",
    value: "74.86%",
    icon: Users,
    bg: "bg-green-100 text-green-600 dark:bg-green-900/40 dark:text-green-200",
  },
  {
    label: "Subscriptions",
    value: "1,248",
    icon: CreditCard,
    bg: "bg-teal-100 text-teal-600 dark:bg-teal-900/40 dark:text-teal-200",
  },
];

const StatsCards = () => {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map(({ label, value, icon: Icon, bg }) => (
        <div
          key={label}
          className="
            bg-white dark:bg-gray-900
            rounded-2xl p-5 shadow-sm
            flex items-center justify-between
            transition-colors
          "
        >
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
            <h2 className="text-md md:text-2xl font-semibold text-gray-800 dark:text-gray-100 mt-1">
              {value}
            </h2>
          </div>

          <div
            className={`w-12 h-12 flex items-center justify-center rounded-xl ${bg}`}
          >
            <Icon size={20} />
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsCards;
