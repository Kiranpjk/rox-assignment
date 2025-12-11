import { useState, useEffect } from 'react';
import api from '../api/axios';

const AdminStores = ({ onStoreAdded }) => {
    const [stores, setStores] = useState([]);
    const [search, setSearch] = useState('');
    const [showForm, setShowForm] = useState(false);
    
    const [newStore, setNewStore] = useState({ name: '', email: '', address: '', ownerId: '' });
    const [msg, setMsg] = useState('');

    const [owners, setOwners] = useState([]);

    const fetchStores = async () => {
        try {
            const params = { search };
            const res = await api.get('/admin/stores', { params });
            setStores(res.data);
        } catch (error) {
            console.error('Error fetching stores', error);
        }
    };

    const fetchOwners = async () => {
        try {
            const res = await api.get('/admin/users', { params: { role: 'store_owner' } });
            setOwners(res.data);
        } catch (error) {
            console.error('Error fetching owners', error);
        }
    };

    useEffect(() => {
        fetchStores();
        fetchOwners();
    }, [search]);

    const handleAddStore = async (e) => {
        e.preventDefault();
        try {
            await api.post('/admin/stores', newStore);
            setMsg('Store added successfully');
            setShowForm(false);
            setNewStore({ name: '', email: '', address: '', ownerId: '' });
            fetchStores();
            if(onStoreAdded) onStoreAdded();
        } catch (error) {
            setMsg(error.response?.data?.message || 'Error adding store');
        }
    };

    return (
        <div>
             <div className="flex justify-between items-center mb-4">
                <input 
                    placeholder="Search Store Name, Address" 
                    className="border p-2 rounded w-64"
                    value={search} 
                    onChange={e => setSearch(e.target.value)} 
                />
                <button 
                    onClick={() => setShowForm(!showForm)} 
                    className="bg-green-600 text-white px-4 py-2 rounded"
                >
                    {showForm ? 'Cancel' : 'Add Store'}
                </button>
            </div>

            {msg && <div className="bg-blue-100 p-2 mb-4 rounded">{msg}</div>}

            {showForm && (
                <form onSubmit={handleAddStore} className="bg-gray-50 p-4 rounded mb-4 border">
                    <h3 className="font-bold mb-2">New Store Details</h3>
                    <div className="grid grid-cols-2 gap-4">
                        <input className="border p-2 rounded" placeholder="Store Name" value={newStore.name} onChange={e => setNewStore({...newStore, name: e.target.value})} required />
                        <input className="border p-2 rounded" placeholder="Store Email" type="email" value={newStore.email} onChange={e => setNewStore({...newStore, email: e.target.value})} required />
                        <input className="border p-2 rounded" placeholder="Address" value={newStore.address} onChange={e => setNewStore({...newStore, address: e.target.value})} />
                        
                        {/* Owner Selection Dropdown */}
                        <select 
                            className="border p-2 rounded" 
                            value={newStore.ownerId} 
                            onChange={e => setNewStore({...newStore, ownerId: e.target.value})}
                        >
                            <option value="">Select Store Owner (Optional)</option>
                            {owners.map(owner => (
                                <option key={owner.id} value={owner.id}>
                                    {owner.name} ({owner.email})
                                </option>
                            ))}
                        </select>
                    </div>
                    <button type="submit" className="mt-4 bg-blue-600 text-white px-4 py-2 rounded">Save Store</button>
                </form>
            )}

            <table className="w-full border-collapse border text-left">
                <thead>
                    <tr className="bg-gray-100">
                        <th className="border p-2">Name</th>
                        <th className="border p-2">Email</th>
                        <th className="border p-2">Address</th>
                        <th className="border p-2">Rating</th>
                    </tr>
                </thead>
                <tbody>
                    {stores.map(s => (
                        <tr key={s.id}>
                            <td className="border p-2">{s.name}</td>
                            <td className="border p-2">{s.email}</td>
                            <td className="border p-2">{s.address}</td>
                            <td className="border p-2 font-bold text-yellow-600">{s.rating || 0} ★</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default AdminStores;
