import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./components/RootLayout.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import DataTable from "./components/dashboard/DataTable.jsx";
import Insights from "./components/dashboard/Insights.jsx";
import SalesChart from "./components/dashboard/SalesChart.jsx";
import StatsCards from "./components/dashboard/StatsCards.jsx";



function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        { index: true, element: <Dashboard /> },
        { path: "data-table", element: <DataTable /> },
        { path: "insights", element: <Insights /> },
        { path: "sales-chart", element: <SalesChart /> },
        { path: "stats-cards", element: <StatsCards /> },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
}

export default App;

