import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Login from './pages/Login';
import Signup from './pages/Signup';
import AdminDashboard from './pages/AdminDashboard';
import UserDashboard from './pages/UserDashboard';
import OwnerDashboard from './pages/OwnerDashboard';
import ChangePasswordPage from './pages/ChangePasswordPage';
import { AuthProvider, useAuth } from './context/AuthContext';

// Protected Route Wrapper
const PrivateRoute = ({ children, roles }) => {
    const { user, loading } = useAuth();
    
    if (loading) return <div className="p-8 text-center">Loading...</div>;
    
    if (!user) return <Navigate to="/login" replace />;
    
    if (roles && !roles.includes(user.role)) {
        return <div className="p-8 text-red-500">Access Denied: You do not have permission to view this page.</div>;
    }
    
    return children;
};

const AppRoutes = () => {
    return (
        <Routes>
            <Route path="/" element={<Layout />}>
                <Route path="login" element={<Login />} />
                <Route path="signup" element={<Signup />} />
                
                {/* Admin Routes */}
                <Route path="admin/*" element={
                    <PrivateRoute roles={['system_admin']}>
                         <Routes>
                            <Route path="dashboard" element={<AdminDashboard />} />
                            <Route path="users" element={<div className="p-4">Users Management (Use Dashboard or impl separate page)</div>} />
                            <Route path="stores" element={<div className="p-4">Stores Management (Use Dashboard or impl separate page)</div>} />
                         </Routes>
                    </PrivateRoute>
                } />

                {/* User Routes */}
                <Route path="user/*" element={
                    <PrivateRoute roles={['normal_user']}>
                        <Routes>
                            <Route path="dashboard" element={<UserDashboard />} />
                        </Routes>
                    </PrivateRoute>
                } />

                {/* Shared Routes for all logged in users */}
                 <Route path="account/*" element={
                    <PrivateRoute roles={['system_admin', 'normal_user', 'store_owner']}>
                        <Routes>
                            <Route path="change-password" element={<ChangePasswordPage />} />
                        </Routes>
                    </PrivateRoute>
                 } />

                {/* Owner Routes */}
                <Route path="owner/*" element={
                    <PrivateRoute roles={['store_owner']}>
                        <Routes>
                            <Route path="dashboard" element={<OwnerDashboard />} />
                        </Routes>
                    </PrivateRoute>
                } />

                <Route path="/" element={<Navigate to="/login" replace />} />
            </Route>
        </Routes>
    );
};

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App;
