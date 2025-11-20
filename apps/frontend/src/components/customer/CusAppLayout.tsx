import React from 'react';
import { Layout } from 'antd';
import CHeader from './CHeader';
import CFooter from './CFooter';
import { Outlet } from 'react-router-dom';

const CusAppLayout: React.FC = () => {
    return (
        <Layout style={{ minHeight: '100vh' }}>
            <CHeader />
            <Layout.Content style={{ padding: '60px 100px 100px' }}>
                <Outlet /> {/* This will render the dynamic page content */}
            </Layout.Content>
            <CFooter />
        </Layout>
    );
};

export default CusAppLayout;
