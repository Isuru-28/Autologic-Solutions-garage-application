// import React from 'react';
import { Layout, Typography } from 'antd';

const { Footer } = Layout;
const { Text } = Typography;

function CFooter() {
    return (
        <Footer style={{ textAlign: 'center', background: '#c3edfa', padding: '24px 50px' }}>
            <Text>©2024 Wheels Doc. All rights reserved.</Text>
            <br />
            <Text type="secondary">Designed and built by ISA</Text>
        </Footer>
    );
}

export default CFooter;