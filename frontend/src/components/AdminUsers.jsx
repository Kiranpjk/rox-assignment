import { useState, useEffect } from 'react';
import api from '../api/axios';

const AdminUsers = () => {
    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState('');
    const [roleFilter, setRoleFilter] = useState('');
    const [showForm, setShowForm] = useState(false);
    
    // New User State
    const [newUser, setNewUser] = useState({ name: '', email: '', password: '', address: '', role: 'normal_user' });
    const [msg, setMsg] = useState('');

    const [sortBy, setSortBy] = useState('name');
    const [order, setOrder] = useState('ASC');

    const fetchUsers = async () => {
        try {
            const params = { search, role: roleFilter, sortBy, order };
            const res = await api.get('/admin/users', { params });
            setUsers(res.data);
        } catch (error) {
            console.error('Error fetching users', error);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, [search, roleFilter, sortBy, order]);

    const handleAddUser = async (e) => {
        e.preventDefault();
        try {
            await api.post('/admin/users', newUser);
            setMsg('User added successfully');
            setShowForm(false);
            setNewUser({ name: '', email: '', password: '', address: '', role: 'normal_user' });
            fetchUsers();
        } catch (error) {
            setMsg(error.response?.data?.message || 'Error adding user');
        }
    };

    const handleSort = (field) => {
        if (sortBy === field) {
            setOrder(order === 'ASC' ? 'DESC' : 'ASC');
        } else {
            setSortBy(field);
            setOrder('ASC');
        }
    };

    return (
        <div>
            {/* ... search and filter ... */}
            <div className="flex justify-between items-center mb-4">
                <div className="flex gap-4">
                    <input 
                        placeholder="Search Name, Email, Address" 
                        className="border p-2 rounded"
                        value={search} 
                        onChange={e => setSearch(e.target.value)} 
                    />
                    <select className="border p-2 rounded" value={roleFilter} onChange={e => setRoleFilter(e.target.value)}>
                        <option value="">All Roles</option>
                        <option value="system_admin">Admin</option>
                        <option value="store_owner">Store Owner</option>
                        <option value="normal_user">User</option>
                    </select>
                </div>
                <button 
                    onClick={() => setShowForm(!showForm)} 
                    className="bg-green-600 text-white px-4 py-2 rounded"
                >
                    {showForm ? 'Cancel' : 'Add User'}
                </button>
            </div>

            {msg && <div className="bg-blue-100 p-2 mb-4 rounded">{msg}</div>}

            {showForm && (
                <form onSubmit={handleAddUser} className="bg-gray-50 p-4 rounded mb-4 border">
                    {/* ... form fields ... */}
                     <h3 className="font-bold mb-2">New User Details</h3>
                    <div className="grid grid-cols-2 gap-4">
                        <input className="border p-2 rounded" placeholder="Name" value={newUser.name} onChange={e => setNewUser({...newUser, name: e.target.value})} required />
                        <input className="border p-2 rounded" placeholder="Email" type="email" value={newUser.email} onChange={e => setNewUser({...newUser, email: e.target.value})} required />
                        <input className="border p-2 rounded" placeholder="Password" type="password" value={newUser.password} onChange={e => setNewUser({...newUser, password: e.target.value})} required />
                        <input className="border p-2 rounded" placeholder="Address" value={newUser.address} onChange={e => setNewUser({...newUser, address: e.target.value})} />
                        <select className="border p-2 rounded" value={newUser.role} onChange={e => setNewUser({...newUser, role: e.target.value})}>
                            <option value="normal_user">Normal User</option>
                            <option value="store_owner">Store Owner</option>
                            <option value="system_admin">System Admin</option>
                        </select>
                    </div>
                    <button type="submit" className="mt-4 bg-blue-600 text-white px-4 py-2 rounded">Save User</button>
                </form>
            )}

            <table className="w-full border-collapse border text-left">
                <thead>
                    <tr className="bg-gray-100 cursor-pointer select-none">
                        <th className="border p-2 hover:bg-gray-200" onClick={() => handleSort('name')}>Name {sortBy === 'name' && (order === 'ASC' ? '▲' : '▼')}</th>
                        <th className="border p-2 hover:bg-gray-200" onClick={() => handleSort('email')}>Email {sortBy === 'email' && (order === 'ASC' ? '▲' : '▼')}</th>
                        <th className="border p-2 hover:bg-gray-200" onClick={() => handleSort('role')}>Role {sortBy === 'role' && (order === 'ASC' ? '▲' : '▼')}</th>
                        <th className="border p-2 hover:bg-gray-200" onClick={() => handleSort('address')}>Address {sortBy === 'address' && (order === 'ASC' ? '▲' : '▼')}</th>
                        <th className="border p-2">Rating (if Owner)</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map(u => (
                        <tr key={u.id}>
                            <td className="border p-2">{u.name}</td>
                            <td className="border p-2">{u.email}</td>
                            <td className="border p-2">{u.role}</td>
                            <td className="border p-2 text-sm">{u.address}</td>
                            <td className="border p-2">{u.store ? u.store.rating : '-'}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default AdminUsers;
