import React, {useState} from 'react';
import {Layout, Menu, type MenuProps} from 'antd';
import {Link, useLocation} from 'react-router-dom';
import {
    AppstoreOutlined,
    DashboardOutlined,
    ClockCircleOutlined, UserOutlined
} from '@ant-design/icons';
import Logo from "../../assets/Images/Logo.png";
import CollapsedLogo from "../../assets/Images/CollapsedLogo.png";

const {Sider} = Layout;

const AdminSideNav: React.FC = () => {
    const [collapsed, setCollapsed] = useState(false);
    const location = useLocation();

    const SMLoggedIn = !!sessionStorage.getItem('ServiceManagerToken');
    const SALoggedIn = !!sessionStorage.getItem('SuperAdminToken');

    const selectedKeySm = (() => {
        switch (location.pathname) {
            case '/smdashboard':
                return '1';
            case '/smbookings':
                return '2';
            case '/smtimeslots':
                return '3';
            default:
                return '1';
        }
    })();

    const selectedKeySa = (() => {
        switch (location.pathname) {
            case '/sadashboard':
                return '1';
            case '/servicemanagers':
                return '2';
            case '/customers':
                return '3';
            default:
                return '1';
        }
    })();

    const menuItemsSm: MenuProps['items'] = [
        {
            key: '1',
            icon: <DashboardOutlined/>,
            label: <Link to="/smdashboard">Dashboard</Link>,
        },
        {
            key: '2',
            icon: <AppstoreOutlined/>,
            label: <Link to="/smbookings">Bookings</Link>,
        },
        {
            key: '3',
            icon: <ClockCircleOutlined/>,
            label: <Link to="/smtimeslots">Time slots</Link>,
        },
    ];

    const menuItemsSa: MenuProps['items'] = [
        {
            key: '1',
            icon: <DashboardOutlined/>,
            label: <Link to="/sadashboard">Dashboard</Link>,
        },
        {
            key: '2',
            icon: <UserOutlined/>,
            label: <Link to="/servicemanagers">Service Managers</Link>,
        },
        {
            key: '3',
            icon: <UserOutlined/>,
            label: <Link to="/customers">Customers</Link>,
        },
    ];

    return (
        <Sider collapsible collapsed={collapsed} onCollapse={setCollapsed} style={{background: '#c3edfa'}}>
            {SMLoggedIn ? (
            <Link to="/smdashboard">
                <div style={{
                    width: 120,
                    height: 50,
                    margin: '9px 16px',
                    display: 'flex',
                    alignItems: 'center'
                }}>
                    <img
                        src={collapsed ? CollapsedLogo : Logo}
                        alt="Logo"
                        style={{height: '100%', transition: 'width 0.2s, height 0.2s'}}
                    />
                </div>
            </Link>
            ) : SALoggedIn ? (
                <Link to="/sadashboard">
                    <div style={{
                        width: 120,
                        height: 50,
                        margin: '9px 16px',
                        display: 'flex',
                        alignItems: 'center'
                    }}>
                        <img
                            src={collapsed ? CollapsedLogo : Logo}
                            alt="Logo"
                            style={{height: '100%', transition: 'width 0.2s, height 0.2s'}}
                        />
                    </div>
                </Link>
            ) : null}
            {SMLoggedIn ? (
                <Menu
                    selectedKeys={[selectedKeySm]}
                    mode="inline"
                    items={menuItemsSm}
                    style={{background: '#c3edfa', color: '#000'}}
                />
            ) : SALoggedIn ? (
                <Menu
                    selectedKeys={[selectedKeySa]}
                    mode="inline"
                    items={menuItemsSa}
                    style={{background: '#c3edfa', color: '#000'}}
                />
            ) : null}
        </Sider>
    );
}

export default AdminSideNav;
