import React, { useState, useEffect } from 'react';
import Layout from '../Layout';

export default function Stocks(){
  const [stocks, setStocks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', quantity: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [selectedStock, setSelectedStock] = useState(null);
  const [showActionMenu, setShowActionMenu] = useState(null);

  useEffect(() => {
    fetchStocks();
  }, []);

  const fetchStocks = () => {
    fetch('/api/stocks')
      .then(res => res.json())
      .then(data => {
        setStocks(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error:', err);
        setError('Failed to load stocks');
        setLoading(false);
      });
  };

  const openAddModal = () => {
    setEditingId(null);
    setFormData({ name: '', quantity: '' });
    setError('');
    setIsModalOpen(true);
  };

  const openEditModal = (stock) => {
    setEditingId(stock.id);
    setFormData({ name: stock.name, quantity: stock.quantity });
    setError('');
    setIsModalOpen(true);
    setShowActionMenu(null);
  };

  const handleAddStock = (e) => {
    e.preventDefault();
    setError('');

    if (!formData.name.trim() || !formData.quantity) {
      setError('All fields are required');
      return;
    }

    setIsSubmitting(true);

    const endpoint = editingId ? `/api/stocks/${editingId}` : '/api/stocks/add';
    const method = editingId ? 'PUT' : 'POST';

    fetch(endpoint, {
      method: method,
      headers: {
        'Content-Type': 'application/json',
        'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.content || ''
      },
      body: JSON.stringify({
        name: formData.name,
        quantity: parseInt(formData.quantity)
      })
    })
      .then(res => {
        if (!res.ok) throw new Error('Failed to save stock');
        return res.json();
      })
      .then(data => {
        if (editingId) {
          setStocks(stocks.map(s => s.id === editingId ? data : s));
        } else {
          setStocks([...stocks, data]);
        }
        setFormData({ name: '', quantity: '' });
        setIsModalOpen(false);
        setEditingId(null);
        setIsSubmitting(false);
      })
      .catch(err => {
        console.error('Error:', err);
        setError('Failed to save stock. Please try again.');
        setIsSubmitting(false);
      });
  };

  const handleDeleteStock = (id) => {
    if (window.confirm('Are you sure you want to delete this stock?')) {
      fetch(`/api/stocks/${id}`, {
        method: 'DELETE',
        headers: {
          'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.content || ''
        }
      })
        .then(res => {
          if (!res.ok) throw new Error('Failed to delete stock');
          setStocks(stocks.filter(s => s.id !== id));
          setShowActionMenu(null);
        })
        .catch(err => {
          console.error('Error:', err);
          setError('Failed to delete stock. Please try again.');
        });
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleStockClick = (stock) => {
    setSelectedStock(stock);
    setShowActionMenu(stock.id);
  };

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
      <div className="mb-8 flex items-center justify-between">
        <h2 className="text-4xl font-bold text-gray-900">Stocks</h2>
        <button
          onClick={openAddModal}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 px-6 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg active:scale-95"
        >
          + Add Stock
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-lg">
        <div className="space-y-3 max-h-96 overflow-y-auto custom-scrollbar">
          {stocks.length > 0 ? (
            stocks.map((stock) => (
              <div key={stock.id} className="relative">
                <div
                  onClick={() => handleStockClick(stock)}
                  className="bg-gray-50 hover:bg-gray-100 border border-gray-200 hover:border-blue-300 rounded-lg p-4 transition-all duration-200 cursor-pointer flex items-center justify-between"
                >
                  <div className="flex-1">
                    <p className="text-gray-900 font-semibold">{stock.name}</p>
                    <p className="text-gray-500 text-sm mt-1">Quantity: {stock.quantity}</p>
                  </div>
                  <div className="text-right ml-4">
                    <p className="text-gray-900 font-bold">{stock.quantity}</p>
                  </div>
                </div>

                {/* Action Menu */}
                {showActionMenu === stock.id && (
                  <div className="absolute top-full right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-40">
                    <button
                      onClick={() => openEditModal(stock)}
                      className="w-full px-4 py-2 text-left text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors flex items-center gap-2 border-b border-gray-100"
                    >
                      <i className="fas fa-edit"></i> Edit
                    </button>
                    <button
                      onClick={() => handleDeleteStock(stock.id)}
                      className="w-full px-4 py-2 text-left text-red-600 hover:bg-red-50 transition-colors flex items-center gap-2"
                    >
                      <i className="fas fa-trash"></i> Delete
                    </button>
                  </div>
                )}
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
          <p className="text-gray-600 text-sm">
            Total Stocks: <span className="font-bold text-gray-900">{stocks.length}</span>
          </p>
        </div>
      </div>

      {/* Add/Edit Stock Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/10 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md animate-in fade-in zoom-in duration-300">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-gray-900">
                {editingId ? 'Edit Stock' : 'Add New Stock'}
              </h3>
              <button
                onClick={() => {
                  setIsModalOpen(false);
                  setEditingId(null);
                  setFormData({ name: '', quantity: '' });
                }}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                ✕
              </button>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4 text-sm">
                {error}
              </div>
            )}

            <form onSubmit={handleAddStock}>
              <div className="space-y-4">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Stock Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="e.g., AAPL"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Quantity</label>
                  <input
                    type="number"
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleInputChange}
                    placeholder="0"
                    min="1"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  />
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => {
                    setIsModalOpen(false);
                    setEditingId(null);
                    setFormData({ name: '', quantity: '' });
                  }}
                  className="flex-1 px-4 py-2.5 border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 px-4 py-2.5 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 disabled:bg-gray-400 transition-all active:scale-95"
                >
                  {isSubmitting ? 'Saving...' : (editingId ? 'Update Stock' : 'Add Stock')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Close action menu when clicking outside */}
      {showActionMenu && (
        <div
          className="fixed inset-0 z-30"
          onClick={() => setShowActionMenu(null)}
        />
      )}
    </Layout>
  );
}