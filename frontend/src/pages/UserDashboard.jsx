import { useState, useEffect } from 'react';
import api from '../api/axios';
import { Star } from 'lucide-react';

const UserDashboard = () => {
    const [stores, setStores] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);

    const fetchStores = async () => {
        try {
            const res = await api.get('/stores', { params: { search } });
            setStores(res.data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching stores', error);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStores();
        // eslint-disable-next-line
    }, [search]);

    const handleRating = async (storeId, rating) => {
        try {
            await api.post('/stores/rating', { storeId, rating });
            // Optimistic update or refetch
            fetchStores();
        } catch (error) {
            alert('Error submitting rating');
        }
    };

    return (
        <div>
            <div className="mb-6 flex justify-between items-center">
                <h2 className="text-2xl font-bold">Stores</h2>
                <input 
                    type="text" 
                    placeholder="Search by Name or Address..." 
                    className="border p-2 rounded w-full max-w-md shadow-sm"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            {loading ? <p>Loading...</p> : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {stores.map(store => (
                        <div key={store.id} className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
                            <h3 className="text-xl font-bold mb-1">{store.name}</h3>
                            <p className="text-gray-600 mb-2 text-sm">{store.address}</p>
                            
                            <div className="flex items-center mb-4">
                                <span className="text-yellow-500 font-bold mr-1">{Number(store.rating).toFixed(1)}</span>
                                <Star fill="currentColor" className="text-yellow-500 w-4 h-4" />
                                <span className="text-gray-400 text-sm ml-2">Overall</span>
                            </div>

                            <div className="border-t pt-4">
                                <p className="text-sm font-semibold mb-2">Your Rating:</p>
                                <div className="flex space-x-1">
                                    {[1, 2, 3, 4, 5].map(star => (
                                        <button 
                                            key={star}
                                            onClick={() => handleRating(store.id, star)}
                                            className="focus:outline-none transition-transform hover:scale-110"
                                        >
                                            <Star 
                                                size={24}
                                                className={star <= (store.myRating || 0) ? "text-yellow-400 fill-current" : "text-gray-300"}
                                            />
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                    {stores.length === 0 && <p className="text-gray-500">No stores found.</p>}
                </div>
            )}
        </div>
    );
};

export default UserDashboard;
