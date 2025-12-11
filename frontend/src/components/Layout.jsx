import { useAuth } from '../context/AuthContext';
import { Link, Outlet, useNavigate } from 'react-router-dom';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    if (!user) return (
        <nav className="bg-blue-600 p-4 text-white flex justify-between items-center">
            <h1 className="text-xl font-bold">Rating App</h1>
            <div className="space-x-4">
                <Link to="/login">Login</Link>
                <Link to="/signup">Signup</Link>
            </div>
        </nav>
    );

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="bg-blue-600 p-4 text-white flex justify-between items-center shadow-md">
            <h1 className="text-xl font-bold">Rating App</h1>
            <div className="flex items-center space-x-6">
                {user.role === 'system_admin' && (
                    <>
                        <Link to="/admin/dashboard" className="hover:underline">Dashboard</Link>
                        <Link to="/admin/users" className="hover:underline">Users</Link>
                        <Link to="/admin/stores" className="hover:underline">Stores</Link>
                    </>
                )}
                {user.role === 'normal_user' && (
                    <Link to="/user/dashboard" className="hover:underline">Stores</Link>
                )}
                {user.role === 'store_owner' && (
                    <Link to="/owner/dashboard" className="hover:underline">My Store</Link>
                )}
                
                <div className="flex items-center space-x-2">
                    <span className="text-sm bg-blue-700 px-2 py-1 rounded">{user.role}</span>
                    <Link to="/account/change-password" className="text-sm hover:underline">Change Password</Link>
                    <button onClick={handleLogout} className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded text-sm">Logout</button>
                </div>
            </div>
        </nav>
    );
};

const Layout = () => {
    return (
        <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
            <Navbar />
            <div className="container mx-auto p-6">
                <Outlet />
            </div>
        </div>
    );
};

export default Layout;
