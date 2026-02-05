import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Dashboard = () => {
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Laptop');
  const [serialNumber, setSerialNumber] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  
  // HISTORY STATES
  const [history, setHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);
  const [selectedAssetName, setSelectedAssetName] = useState(''); // Added missing state

  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user')) || { role: 'employee' };

  const fetchAssets = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/assets', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setAssets(response.data);
      setLoading(false);
    } catch (error) {
      console.error("Fetch Error:", error);
    }
  };

  useEffect(() => { fetchAssets(); }, []);

  // FIXED FETCH HISTORY
  const fetchHistory = async (item) => {
    try {
      const res = await axios.get(`http://localhost:5000/api/assets/history/${item._id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setHistory(res.data);
      setSelectedAssetName(item.name);
      setShowHistory(true);
    } catch (err) {
      alert("Could not load history. Make sure the backend route /history/:id exists.");
    }
  };

  const handleAddAsset = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/assets', 
        { name, category, serialNumber },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setName(''); setSerialNumber('');
      fetchAssets();
    } catch (error) {
      alert("Error adding asset: " + (error.response?.data?.message || "Server error"));
    }
  };

  const deleteAsset = async (id) => {
    if (window.confirm("Delete this asset?")) {
      try {
        await axios.delete(`http://localhost:5000/api/assets/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        fetchAssets();
      } catch (error) {
        alert("Failed to delete");
      }
    }
  };

  const handleAction = async (item, nextStatus) => {
    let assignedTo = item.assignedTo;
    if (nextStatus === 'Assigned') {
      const person = prompt("Enter the name of the person receiving this asset:");
      if (!person) return;
      assignedTo = person;
    } else if (nextStatus === 'Available') {
      assignedTo = null;
    }

    try {
      await axios.put(`http://localhost:5000/api/assets/${item._id}`, 
        { status: nextStatus, assignedTo: assignedTo },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchAssets();
    } catch (error) {
      alert("Error updating status");
    }
  };

  const filteredAssets = assets.filter(asset => 
    asset.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    asset.serialNumber.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const stats = {
    total: assets.length,
    laptops: assets.filter(a => a.category === 'Laptop').length,
    available: assets.filter(a => a.status === 'Available').length
  };

  if (loading) return <div className="p-10 text-center font-bold">Loading Inventory...</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-extrabold text-gray-800 tracking-tight">Inventory Dashboard</h1>
          <button onClick={() => { localStorage.clear(); window.location.href='/'; }} className="bg-red-500 text-white px-4 py-2 rounded-lg font-medium">Logout</button>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-blue-500">
            <p className="text-xs text-gray-400 uppercase font-bold">Total Assets</p>
            <p className="text-3xl font-black">{stats.total}</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-indigo-500">
            <p className="text-xs text-gray-400 uppercase font-bold">Laptops</p>
            <p className="text-3xl font-black">{stats.laptops}</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-green-500">
            <p className="text-xs text-gray-400 uppercase font-bold">Available</p>
            <p className="text-3xl font-black">{stats.available}</p>
          </div>
        </div>

        {/* ADD FORM */}
        {user.role === 'admin' && (
          <div className="bg-white p-6 rounded-xl shadow-sm border mb-8">
            <h3 className="text-lg font-bold mb-4">Add New Equipment</h3>
            <form onSubmit={handleAddAsset} className="flex flex-wrap gap-4">
              <input className="flex-1 border p-2 rounded-lg" type="text" placeholder="Item Name" value={name} onChange={(e) => setName(e.target.value)} required />
              <select className="border p-2 rounded-lg" value={category} onChange={(e) => setCategory(e.target.value)}>
                <option value="Laptop">Laptop</option>
                <option value="Monitor">Monitor</option>
                <option value="Keyboard">Keyboard</option>
                <option value="Other">Other</option>
              </select>
              <input className="flex-1 border p-2 rounded-lg" type="text" placeholder="Serial Number" value={serialNumber} onChange={(e) => setSerialNumber(e.target.value)} required />
              <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold">Add Item</button>
            </form>
          </div>
        )}

        {/* SEARCH */}
        <div className="mb-6">
          <input type="text" placeholder="Search by name or serial..." className="w-full p-4 border rounded-xl shadow-sm" onChange={(e) => setSearchTerm(e.target.value)} />
        </div>

        {/* TABLE */}
        <div className="bg-white rounded-xl shadow-sm border overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-100 border-b text-xs uppercase text-gray-600 font-bold">
                <th className="p-4">Name</th>
                <th className="p-4">Category</th>
                <th className="p-4">Serial</th>
                <th className="p-4 text-center">Status</th>
                <th className="p-4 text-center">Actions</th>
                <th className="p-4 text-center">Remove</th>
              </tr>
            </thead>
            <tbody>
  {filteredAssets.map((item) => (
    <tr key={item._id} className="border-b hover:bg-gray-50 transition">
      <td className="p-4 font-medium">{item.name}</td>
      <td className="p-4 text-gray-600">{item.category}</td>
      <td className="p-4 font-mono text-sm">{item.serialNumber}</td>
      
      {/* STATUS COLUMN - ONLY ONE TD HERE */}
      <td className="p-4 text-center">
        <div className="flex items-center justify-center gap-2">
          <span className={`
            px-3 py-1 rounded-full text-[10px] font-black uppercase transition-all
            ${item.status === 'Available' ? 'bg-green-100 text-green-700' : ''}
            ${item.status === 'Assigned' ? 'bg-blue-100 text-blue-700' : ''}
            ${item.status === 'Under Repair' ? 'bg-yellow-100 text-yellow-700 animate-pulse border border-red-400' : ''}
          `}>
            {item.status}
          </span>
          <button 
            onClick={() => fetchHistory(item)} 
            className="text-lg hover:scale-125 transition active:scale-95" 
            title="View History"
          >
            📜
          </button>
        </div>
      </td>

      {/* ACTIONS COLUMN */}
      <td className="p-4 text-center">
        <div className="flex justify-center gap-2">
          {item.status === 'Available' ? (
            <>
              <button onClick={() => handleAction(item, 'Assigned')} className="bg-blue-100 text-blue-700 px-3 py-1 rounded text-xs font-bold hover:bg-blue-200">Assign</button>
              <button onClick={() => handleAction(item, 'Under Repair')} className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded text-xs font-bold hover:bg-yellow-200">Repair</button>
            </>
          ) : (
            <button onClick={() => handleAction(item, 'Available')} className="bg-green-100 text-green-700 px-3 py-1 rounded text-xs font-bold hover:bg-green-200">Mark Available</button>
          )}
        </div>
      </td>

      {/* REMOVE COLUMN */}
      <td className="p-4 text-center">
        {user.role === 'admin' && (
          <button onClick={() => deleteAsset(item._id)} className="text-red-500 hover:text-red-700 text-sm font-bold">Delete</button>
        )}
      </td>
    </tr>
  ))}
</tbody>
          </table>
        </div>
      </div>

      {/* HISTORY MODAL */}
      {showHistory && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl animate-in fade-in zoom-in duration-200">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-xl font-bold text-gray-800">Asset History</h3>
                <p className="text-sm text-blue-600 font-medium">{selectedAssetName}</p>
              </div>
              <button onClick={() => setShowHistory(false)} className="text-gray-400 hover:text-gray-600 text-3xl">&times;</button>
            </div>
            
            <div className="space-y-4 max-h-80 overflow-y-auto pr-2">
              {history.length === 0 ? (
                <p className="text-gray-400 italic text-center py-10">No activity recorded yet.</p>
              ) : (
                history.map((log) => (
                  <div key={log._id} className="relative pl-6 border-l-2 border-blue-100 py-1">
                    <div className="absolute -left-[9px] top-2 w-4 h-4 rounded-full bg-blue-500 border-4 border-white"></div>
                    <p className="text-sm font-bold text-gray-700">{log.action}</p>
                    <p className="text-[10px] text-gray-400 uppercase tracking-widest mt-1">
                      By {log.performedBy} • {new Date(log.timestamp).toLocaleString()}
                    </p>
                  </div>
                ))
              )}
            </div>
            
            <button onClick={() => setShowHistory(false)} className="w-full mt-6 bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold py-3 rounded-xl transition">
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;