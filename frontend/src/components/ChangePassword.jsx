import { useState } from 'react';
import api from '../api/axios';

const ChangePassword = () => {
    const [formData, setFormData] = useState({ oldPassword: '', newPassword: '' });
    const [msg, setMsg] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMsg('');
        setError('');
        try {
            await api.put('/auth/change-password', formData);
            setMsg('Password updated successfully');
            setFormData({ oldPassword: '', newPassword: '' });
        } catch (err) {
            setError(err.response?.data?.message || 'Error updating password');
        }
    };

    return (
        <div className="bg-white p-6 rounded shadow mt-6 max-w-md">
            <h3 className="text-xl font-bold mb-4">Change Password</h3>
            {msg && <div className="bg-green-100 text-green-700 p-2 mb-2 rounded">{msg}</div>}
            {error && <div className="bg-red-100 text-red-700 p-2 mb-2 rounded">{error}</div>}
            
            <form onSubmit={handleSubmit} className="space-y-3">
                <input 
                    type="password" 
                    placeholder="Old Password"
                    className="w-full border p-2 rounded"
                    value={formData.oldPassword}
                    onChange={e => setFormData({...formData, oldPassword: e.target.value})}
                    required
                />
                <input 
                    type="password" 
                    placeholder="New Password (8-16 chars, 1 Upper, 1 Special)"
                    className="w-full border p-2 rounded"
                    value={formData.newPassword}
                    onChange={e => setFormData({...formData, newPassword: e.target.value})}
                    required
                />
                <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Update Password</button>
            </form>
        </div>
    );
};

export default ChangePassword;
