import React, {useEffect, useState} from 'react';
import {Layout, Menu, Button, Space, message, Dropdown, Modal} from 'antd';
import {Link, useLocation, useNavigate} from 'react-router-dom';
import Logo from '../../assets/Images/Logo.png';
import {LogoutOutlined, UserOutlined, LoginOutlined, PlusCircleOutlined} from "@ant-design/icons";
import axios from "axios";

const {Header} = Layout;

const CHeader: React.FC = () => {
    const [userName, setUserName] = useState('');
    const location = useLocation();
    const navigate = useNavigate();

    const customerToken = sessionStorage.getItem('CustomerToken');


    const fetchUserProfile = async () => {
        try {
            const response = await axios.get('/service-vehicleowner/api/customer/profile', {
                headers: {
                    Authorization: `Bearer ${customerToken}`,
                },
            });
            const profileData = response.data.customer;
            if (profileData && profileData.name) {
                setUserName(profileData.name);
            } else {
                message.error('Failed to retrieve user name.');
            }
        } catch (error) {
            console.error('Failed to fetch user profile:', error);
        }
    };

    useEffect(() => {
        fetchUserProfile();
    }, [customerToken]);

    const selectedKey = (() => {
        switch (location.pathname) {
            case '/':
                return '1';
            case '/cars':
                return '2';
            case '/bookings':
                return '3';
            case '/aboutus':
                return '4';
            case '/contactus':
                return '5';
            default:
                return '1';
        }
    })();

    const isLoggedIn = !!sessionStorage.getItem('CustomerToken');

    const handleLogout = () => {
        Modal.confirm({
            title: 'Confirm Logout',
            content: 'Are you sure you want to log out?',
            okText: 'Yes',
            cancelText: 'No',
            onOk: () => {
                sessionStorage.removeItem('CustomerToken');
                message.success('Logged out successfully');
                navigate('/');
            },
            onCancel: () => {
                message.info('Logout canceled');
            }
        });
    };

    const menu = (
        <Menu>
            <Menu.Item key="1" icon={<UserOutlined/>}>
                <Link to="/profile">Profile</Link>
            </Menu.Item>
            <Menu.Item key="2" icon={<LogoutOutlined/>} onClick={handleLogout}>
                Logout
            </Menu.Item>
        </Menu>
    );

    return (
        <Header style={{
            zIndex: 1,
            width: '100%',
            background: '#c3edfa',
            padding: '24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            margin: 0
        }}>
            <div style={{display: 'flex', alignItems: 'center'}}>
                <Link to="/">
                    <div style={{width: 120, height: 50, marginRight: 24, paddingBottom: 5}}>
                        <img src={Logo} alt="Logo" style={{height: '100%'}}/>
                    </div>
                </Link>
                <Menu mode="horizontal" selectedKeys={[selectedKey]} style={{flex: 1, background: '#c3edfa'}}>
                    <Menu.Item key="1">
                        <Link to="/">Home</Link>
                    </Menu.Item>
                    <Menu.Item key="2">
                        <Link to="/cars">Cars</Link>
                    </Menu.Item>
                    <Menu.Item key="3">
                        <Link to="/bookings">Bookings</Link>
                    </Menu.Item>
                    <Menu.Item key="4">
                        <Link to="/aboutus">About Us</Link>
                    </Menu.Item>
                    <Menu.Item key="5">
                        <Link to="/contactus">Contact Us</Link>
                    </Menu.Item>
                </Menu>
            </div>
            <Space>
                {isLoggedIn ? (
                    <>
                        <Dropdown overlay={menu} placement="bottomRight">
                            <Button type="primary" icon={<UserOutlined/>} style={{marginRight: '8px'}}>
                                {userName}
                            </Button>
                        </Dropdown>
                    </>
                ) : (
                    <>
                        <Button type="default" icon={<LoginOutlined/>}>
                            <Link to="/login">Login</Link>
                        </Button>
                        <Button type="primary" icon={<PlusCircleOutlined/>}>
                            <Link to="/signup">Sign Up</Link>
                        </Button>
                    </>
                )}
            </Space>
        </Header>
    );
};

export default CHeader;
