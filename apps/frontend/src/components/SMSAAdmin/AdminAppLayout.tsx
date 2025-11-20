import React from 'react';
import { Outlet } from 'react-router-dom';
import { Layout } from 'antd';
import AdminHeader from './AdminHeader.tsx';
import AdminSideNav from './AdminSideNav.tsx';

const AdminAppLayout: React.FC = () => {
    return (
        <Layout style={{ minHeight: '100vh' }}>
            <AdminSideNav />
            <Layout>
                <AdminHeader />
                <div style={{ padding: '24px' }}>
                    <Outlet /> {/* This is where the routed component will render */}
                </div>
            </Layout>
        </Layout>
    );
};

export default AdminAppLayout;
