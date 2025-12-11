import { useState, useEffect } from 'react';
import api from '../api/axios';
import { Star } from 'lucide-react';

const OwnerDashboard = () => {
    const [store, setStore] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const fetchMyStore = async () => {
        try {
            const res = await api.get('/stores/my-store');
            setStore(res.data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching store', error);
            setError('Could not load store details. Are you assigned to a store?');
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMyStore();
        // eslint-disable-next-line
    }, []);

    if (loading) return <div>Loading...</div>;
    if (error) return <div className="text-red-500">{error}</div>;
    if (!store) return <div>No store details found.</div>;

    return (
        <div className="max-w-4xl mx-auto">
            <div className="bg-white p-6 rounded shadow mb-6">
                <h2 className="text-3xl font-bold mb-2">{store.name}</h2>
                <p className="text-gray-600 mb-4">{store.address}</p>
                <div className="flex items-center text-2xl font-bold text-yellow-600">
                    <span className="mr-2">{Number(store.rating).toFixed(1)}</span>
                    <Star fill="currentColor" size={32} />
                    <span className="text-gray-400 text-lg font-normal ml-2">Average Rating</span>
                </div>
            </div>

            <div className="bg-white p-6 rounded shadow">
                <h3 className="text-xl font-bold mb-4">Customer Ratings</h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-100 border-b">
                                <th className="p-3">User Name</th>
                                <th className="p-3">Email</th>
                                <th className="p-3">Rating</th>
                            </tr>
                        </thead>
                        <tbody>
                            {store.ratings && store.ratings.length > 0 ? (
                                store.ratings.map(r => (
                                    <tr key={r.id} className="border-b hover:bg-gray-50">
                                        <td className="p-3">{r.user ? r.user.name : 'Unknown'}</td>
                                        <td className="p-3 text-gray-600">{r.user ? r.user.email : '-'}</td>
                                        <td className="p-3">
                                            <div className="flex items-center">
                                                <span className="font-bold mr-1">{r.rating}</span>
                                                <Star size={16} className="text-yellow-500 fill-current" />
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="3" className="p-4 text-center text-gray-500">No ratings yet.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default OwnerDashboard;
