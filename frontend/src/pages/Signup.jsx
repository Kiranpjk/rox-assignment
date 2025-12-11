import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Signup = () => {
    const [formData, setFormData] = useState({ name: '', email: '', password: '', address: '', role: 'normal_user' });
    const [error, setError] = useState('');
    const { signup } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        
        // Basic frontend validation
        if (formData.name.length === 0) {
            return setError('Name is required');
        }
        if (formData.address.length > 400) {
            return setError('Address too long');
        }
        if (!/^(?=.*[A-Z])(?=.*[!@#$&*])(?=.*[0-9].*)(?=.*[a-z].*).{8,16}$/.test(formData.password) && 
            !(/[A-Z]/.test(formData.password) && /[!@#$%^&*]/.test(formData.password) && formData.password.length >= 8 && formData.password.length <= 16)) {
             // Fallback loose check to match backend "simpler" regex if complex one fails or vice versa
             // Using the simpler logic: 8-16, 1 Upper, 1 Special
             const p = formData.password;
             if (p.length < 8 || p.length > 16 || !/[A-Z]/.test(p) || !/[!@#$%^&*(),.?":{}|<>]/.test(p)) {
                 return setError('Password must be 8-16 chars, 1 Uppercase, 1 Special char.');
             }
        }

        try {
            await signup(formData);
            navigate('/user/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Signup failed');
        }
    };

    return (
        <div className="max-w-md mx-auto mt-10 bg-white p-6 rounded-lg shadow">
            <h2 className="text-2xl font-bold mb-4">Signup</h2>
            {error && <div className="bg-red-100 text-red-700 p-2 mb-4 rounded">{error}</div>}
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-gray-700">Name</label>
                    <input 
                        type="text" 
                        required 
                        className="w-full border p-2 rounded"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                </div>
                <div>
                    <label className="block text-gray-700">Email</label>
                    <input 
                        type="email" 
                        required 
                        className="w-full border p-2 rounded"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                </div>
                <div>
                    <label className="block text-gray-700">Password (8-16, 1 Upper, 1 Special)</label>
                    <input 
                        type="password" 
                        required 
                        className="w-full border p-2 rounded"
                        value={formData.password}
                        onChange={(e) => setFormData({...formData, password: e.target.value})}
                    />
                </div>
                <div>
                    <label className="block text-gray-700">Address (Max 400)</label>
                    <textarea 
                        className="w-full border p-2 rounded"
                        value={formData.address}
                        onChange={(e) => setFormData({...formData, address: e.target.value})}
                    />
                </div>
                <div>
                    <label className="block text-gray-700">Role</label>
                    <select 
                        className="w-full border p-2 rounded"
                        value={formData.role}
                        onChange={(e) => setFormData({...formData, role: e.target.value})}
                    >
                        <option value="normal_user">Normal User</option>
                        <option value="store_owner">Store Owner</option>
                        <option value="system_admin">System Admin</option>
                    </select>
                </div>
                <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">Sign Up</button>
            </form>
        </div>
    );
};

export default Signup;
