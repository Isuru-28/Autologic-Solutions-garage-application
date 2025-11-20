import React, {useEffect, useState} from 'react';
import {Layout, Button, Dropdown, Menu, message, Modal} from 'antd';
import {Link, useNavigate} from 'react-router-dom';
import {UserOutlined, LogoutOutlined} from '@ant-design/icons';
import axios from 'axios';

const {Header} = Layout;

const AdminHeader: React.FC = () => {
    const [userName, setUserName] = useState('');
    const navigate = useNavigate();

    const serviceManagerToken = sessionStorage.getItem('ServiceManagerToken');

    const SMLoggedIn = !!sessionStorage.getItem('ServiceManagerToken');
    const SALoggedIn = !!sessionStorage.getItem('SuperAdminToken');


    const fetchUserProfile = async () => {
        try {
            const response = await axios.get('/service-garageowner/api/servicemanager/profile', {
                headers: {
                    Authorization: `Bearer ${serviceManagerToken}`,
                },
            });
            const profileData = response.data.serviceManager;
            if (profileData && profileData.name) {
                setUserName(profileData.name);
            } else {
                message.error('Failed to retrieve user name.');
            }
        } catch (error) {
            console.error('Failed to fetch user profile:', error.response ? error.response.data : error.message);
        }
    };

    useEffect(() => {
        fetchUserProfile();
    }, [serviceManagerToken]);

    const handleLogout = () => {
        Modal.confirm({
            title: 'Confirm Logout',
            content: 'Are you sure you want to log out?',
            okText: 'Yes',
            cancelText: 'No',
            onOk: () => {
                sessionStorage.removeItem('ServiceManagerToken');
                sessionStorage.removeItem('SuperAdminToken');
                message.success('Logged out successfully');
                navigate('/login');
            },
            onCancel: () => {
                message.info('Logout canceled');
            },
        });
    };

    const menu = (
        <Menu>
            <Menu.Item key="1" icon={<UserOutlined/>}>
                <Link to="/smprofile">Profile</Link>
            </Menu.Item>
            <Menu.Item key="2" icon={<LogoutOutlined/>} onClick={handleLogout}>
                Logout
            </Menu.Item>
        </Menu>
    );

    return (
        <Header
            style={{
                zIndex: 1,
                width: '100%',
                background: '#c3edfa',
                padding: '24px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
            }}
        >
            <div></div>

            <div style={{display: 'flex', alignItems: 'center'}}>
                {SMLoggedIn ? (
                    <Dropdown overlay={menu} placement="bottomRight">
                        <Button type="primary" icon={<UserOutlined/>} style={{marginRight: '8px'}}>
                            {userName || 'Loading...'}
                        </Button>
                    </Dropdown>
                ) : SALoggedIn ? (
                    <Button type="primary" danger icon={<LogoutOutlined/>} style={{marginRight: '8px'}}
                            onClick={handleLogout}>
                        Log out
                    </Button>
                ) : null}
            </div>
        </Header>
    );
};

export default AdminHeader;
