import React, { useEffect, useState } from 'react'
import Dashboard from './Dashboard';
import Login from './pages/Login';
import api from './api';

const App = () => {
    const [authStatus, setAuthStatus] = useState('loading');

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) {
            setAuthStatus('fail');
            return;
        }

        api.get('/admin/count')
        .then(() => setAuthStatus('ok'))
        .catch(() => {
            localStorage.removeItem('token');
            localStorage.removeItem('loginTime');
            setAuthStatus('fail');
        });
    }, []);

    if (authStatus === 'loading') return null;
    if (authStatus === 'fail') return <Login />;
    return <Dashboard />;
}

export default App
