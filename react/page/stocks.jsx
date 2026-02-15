import React, { useState, useEffect } from 'react';
import Layout from '../Layout';

export default function Stocks(){
  const [stocks, setStocks] = useState([]);
  const [loading, setLoading] = useState(true);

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

  if (loading) {
    return (
      <Layout>
        <div className="flex items-center justify-center min-h-96">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading stocks...</p>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <h2 className="text-4xl font-bold text-gray-900 mb-8">All Stocks</h2>

      <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-lg">
        {/* Stocks List */}
        <div className="space-y-3 max-h-96 overflow-y-auto custom-scrollbar">
          {stocks.length > 0 ? (
            stocks.map((stock) => (
              <div
                key={stock.id}
                className="bg-gray-50 hover:bg-gray-100 border border-gray-200 hover:border-blue-300 rounded-lg p-4 transition-all duration-200 cursor-pointer"
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className="text-gray-900 font-semibold">{stock.name}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-gray-900 font-bold">{stock.quantity}</p>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12">
              <i className="fas fa-inbox text-gray-400 text-3xl mb-3 block"></i>
              <p className="text-gray-500">No stocks available</p>
            </div>
          )}
        </div>

        <div className="mt-6 pt-6 border-t border-gray-200">
          <p className="text-gray-600 text-sm">Total Stocks: <span className="font-bold text-gray-900">{stocks.length}</span></p>
        </div>
      </div>
    </Layout>
  );
}