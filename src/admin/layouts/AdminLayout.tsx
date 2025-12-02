import { Outlet } from 'react-router-dom';
import { Container, Row, Col } from 'react-bootstrap';
import AdminSidebar from './AdminSidebar';
import { useState, useEffect } from 'react';
import axios from 'axios';

const AdminLayout = () => {
    const [themeColor, setThemeColor] = useState('#212529');
    const [logo, setLogo] = useState('');

    useEffect(() => {
        const fetchSettings = async () => {
            try {
                const { data } = await axios.get('http://localhost:5000/api/settings');
                if (data.adminThemeColor) setThemeColor(data.adminThemeColor);
                if (data.logo) setLogo(data.logo);
            } catch (error) {
                console.error('Error fetching settings:', error);
            }
        };
        fetchSettings();
    }, []);

    return (
        <div className="d-flex min-vh-100 bg-light">
            <AdminSidebar themeColor={themeColor} logo={logo} />
            <div className="flex-grow-1 d-flex flex-column" style={{ overflowX: 'hidden' }}>
                <header className="bg-white shadow-sm py-3 px-4 d-flex justify-content-between align-items-center">
                    <h5 className="m-0 fw-bold text-secondary">Admin Dashboard</h5>
                    <div className="d-flex align-items-center gap-3">
                        <div className="rounded-circle bg-secondary text-white d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>
                            A
                        </div>
                    </div>
                </header>
                <main className="p-4 flex-grow-1">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;
