import React, { useState, useEffect, useMemo } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Search } from "lucide-react";
import Layout from "../Layout";
import { useTheme } from "../Themecontext";

export default function Dashboard() {
  const { isDarkMode } = useTheme();
  const [stocks, setStocks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  // Chart data - portfolio performance
  const chartData = [
    { month: "Jan", value: 25000 },
    { month: "Feb", value: 28000 },
    { month: "Mar", value: 26500 },
    { month: "Apr", value: 31000 },
    { month: "May", value: 35200 },
    { month: "Jun", value: 38500 },
  ];

  useEffect(() => {
    fetch('/api/stocks')
      .then(res => res.json())
      .then(data => {
        setStocks(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error:', err);
        setLoading(false);
      });
  }, []);

  // Filter stocks based on search query
  const filteredStocks = useMemo(() => {
    if (!searchQuery.trim()) return stocks;
    return stocks.filter((stock) =>
      stock.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery, stocks]);

  return (
    <Layout>
      <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">Dashboard</h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {/* Chart Section */}
        <div className="lg:col-span-2">
          <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 shadow-lg hover:shadow-xl dark:hover:shadow-blue-500/10 transition-shadow h-full">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <i className="fas fa-chart-bar text-blue-500"></i>
              Portfolio Performance
            </h3>
            <div className="w-full h-96">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke={isDarkMode ? "#374151" : "#e5e7eb"} />
                  <XAxis dataKey="month" stroke={isDarkMode ? "#9ca3af" : "#6b7280"} />
                  <YAxis stroke={isDarkMode ? "#9ca3af" : "#6b7280"} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: isDarkMode ? "#1f2937" : "#ffffff",
                      border: isDarkMode ? "1px solid #374151" : "1px solid #e5e7eb",
                      borderRadius: "8px",
                    }}
                    labelStyle={{ color: isDarkMode ? "#e5e7ff" : "#1f2937" }}
                    formatter={(value) => `$${value.toLocaleString()}`}
                  />
                  <Bar
                    dataKey="value"
                    fill="#3b82f6"
                    radius={[8, 8, 0, 0]}
                    animationDuration={800}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Stocks List Section - Right side */}
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 shadow-lg flex flex-col h-full">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <i className="fas fa-list text-blue-500"></i>
              Your Stocks
            </h3>

            {/* Search Bar */}
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search stocks..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white text-sm placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                >
                  <i className="fas fa-times text-sm"></i>
                </button>
              )}
            </div>

            {/* Stocks List - Scrollable */}
            <div className="space-y-2 flex-1 overflow-y-auto custom-scrollbar">
              {loading ? (
                <div className="text-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto mb-2"></div>
                  <p className="text-gray-500 dark:text-gray-400 text-xs">Loading...</p>
                </div>
              ) : filteredStocks.length > 0 ? (
                filteredStocks.map((stock) => (
                  <div
                    key={stock.id}
                    className="bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 border border-gray-200 dark:border-gray-600 hover:border-blue-300 dark:hover:border-blue-500 rounded-lg p-3 transition-all duration-200 cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <p className="text-gray-900 dark:text-white font-semibold text-sm truncate">{stock.name}</p>
                      </div>
                      <div className="text-right whitespace-nowrap">
                        <p className="text-gray-900 dark:text-white font-bold text-sm">{stock.quantity}</p>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8">
                  <i className="fas fa-search text-gray-400 dark:text-gray-500 text-xl mb-2 block"></i>
                  <p className="text-gray-500 dark:text-gray-400 text-xs">No stocks found</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}