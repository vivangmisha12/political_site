import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
    const token = localStorage.getItem('token');
    const userStr = localStorage.getItem('user');
    const user = userStr ? JSON.parse(userStr) : null;

    if (!token || !user || user.role !== 'admin') {
        // If not logged in as admin, redirect to login page
        return <Navigate to="/login" replace />;
    }

    return children;
};

export default ProtectedRoute;
