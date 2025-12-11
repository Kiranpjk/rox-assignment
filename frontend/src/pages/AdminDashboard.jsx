import { useEffect, useState } from 'react';
import api from '../api/axios';
import AdminUsers from '../components/AdminUsers';
import AdminStores from '../components/AdminStores';

const AdminDashboard = () => {
    const [stats, setStats] = useState({ totalUsers: 0, totalStores: 0, totalRatings: 0 });
    const [tab, setTab] = useState('overview');

    const fetchStats = async () => {
        try {
            const res = await api.get('/admin/dashboard');
            setStats(res.data);
        } catch (error) {
            console.error('Error fetching stats', error);
        }
    };

    useEffect(() => {
        fetchStats();
    }, []);

    return (
        <div className="space-y-6">
            <h2 className="text-3xl font-bold">Admin Dashboard</h2>
            
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded shadow border-l-4 border-blue-500">
                    <h3 className="text-gray-500">Total Users</h3>
                    <p className="text-3xl font-bold">{stats.totalUsers}</p>
                </div>
                <div className="bg-white p-6 rounded shadow border-l-4 border-green-500">
                    <h3 className="text-gray-500">Total Stores</h3>
                    <p className="text-3xl font-bold">{stats.totalStores}</p>
                </div>
                <div className="bg-white p-6 rounded shadow border-l-4 border-yellow-500">
                    <h3 className="text-gray-500">Total Ratings</h3>
                    <p className="text-3xl font-bold">{stats.totalRatings}</p>
                </div>
            </div>

            {/* Navigation Tabs */}
            <div className="flex border-b">
                <button 
                    className={`px-4 py-2 ${tab === 'overview' ? 'border-b-2 border-blue-500 font-bold' : ''}`}
                    onClick={() => setTab('overview')}
                >
                    Overview
                </button>
                <button 
                    className={`px-4 py-2 ${tab === 'users' ? 'border-b-2 border-blue-500 font-bold' : ''}`}
                    onClick={() => setTab('users')}
                >
                    Manage Users
                </button>
                <button 
                    className={`px-4 py-2 ${tab === 'stores' ? 'border-b-2 border-blue-500 font-bold' : ''}`}
                    onClick={() => setTab('stores')}
                >
                    Manage Stores
                </button>
            </div>

            {/* Content Area */}
            <div className="bg-white p-6 rounded shadow">
                {tab === 'overview' && (
                    <div className="text-gray-600">Select a tab to manage system resources.</div>
                )}
                {tab === 'users' && <AdminUsers />}
                {tab === 'stores' && <AdminStores onStoreAdded={fetchStats} />}
            </div>
        </div>
    );
};

export default AdminDashboard;
