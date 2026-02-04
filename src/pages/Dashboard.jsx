import TopBar from "../components/Topbar";
import { StatsCards, SalesChart, Insights, DataTable } from "../components/dashboard";

const Dashboard = () => {
  return (
    <div className="flex min-h-screen w-full  sm:rounded-none lg:rounded-2xl lg:shadow-sm">
      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-auto">
        {/* Top Bar */}
        <TopBar title="Dashboard" />

        {/* Page Content */}
        <main className="py-4 px-0 sm:p-5 lg:p-6 space-y-6">
          <StatsCards />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <SalesChart />
            <Insights />
          </div>

          <DataTable />
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
