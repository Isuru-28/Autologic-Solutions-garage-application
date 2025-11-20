import React from 'react';
import {Layout} from 'antd';

const {Content} = Layout;

const SMDashboard: React.FC = () => {

    return (
        <Content className="p-4" style={{display: 'flex', justifyContent: 'center'}}>
            <div className="bg-white p-4 rounded shadow" style={{maxWidth: '600px', width: '100%'}}>
                <h2>Welcome to Your Dashboard</h2>
                <p>Your dashboard content goes here.</p>
            </div>
        </Content>
    );
}

export default SMDashboard;
