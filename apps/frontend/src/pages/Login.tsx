import React from 'react';
import { Form, Input, Button, Card, Typography, Layout, message } from 'antd';
import { LockOutlined, MailOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { jwtDecode } from 'jwt-decode'

const { Title } = Typography;

interface LoginFormValues {
    email: string;
    password: string;
    roles?: string[];
}

const Login: React.FC = () => {
    const navigate = useNavigate();

    const loginUser = async (values: LoginFormValues) => {
        let isGarageOwnerLoginSuccessful = false
        let isCustomerLoginSuccessful = false

        try {
            const response = await axios.post('/service-garageowner/api/auth/login', {
                email: values.email,
                password: values.password
            }, {
                withCredentials: true
            })

            const token = response.data.token
            const adminRole = jwtDecode<LoginFormValues>(token).roles[0]
            console.log('Admin Role:', adminRole)

            let dashboardPath

            switch (adminRole) {
                case 'SuperAdmin':
                    dashboardPath = '/sadashboard'
                    break
                case 'ServiceManager':
                    dashboardPath = '/smdashboard'
                    break
                default:
                    throw new Error('Invalid admin role')
            }

            if (response.data) {
                sessionStorage.setItem(`${adminRole}Token`, token)
                message.success(`${adminRole} login successful`)
                navigate(dashboardPath)
                isGarageOwnerLoginSuccessful = true
            } else {
                throw new Error('You do not have permission to access this area')
            }
        } catch (error) {
            console.error('Garage owner login failed:', error)
        }

        if (!isGarageOwnerLoginSuccessful) {
            try {
                console.log('Attempting customer login')
                const customerResponse = await axios.post('/service-vehicleowner/api/auth/login', {
                    email: values.email,
                    password: values.password
                }, {
                    withCredentials: true
                })

                const customerToken = customerResponse.data.token
                const customerRole = jwtDecode<LoginFormValues>(customerToken).roles[0]
                console.log('Customer Role:', customerRole)

                if (customerRole === 'Customer') {
                    if (customerResponse.data) {
                        sessionStorage.setItem('CustomerToken', customerToken)
                        message.success('Customer login successful')
                        navigate('/')
                        isCustomerLoginSuccessful = true
                    } else {
                        throw new Error('Login failed')
                    }
                } else {
                    throw new Error('Invalid customer role')
                }
            } catch (error) {
                console.error('Customer login failed:', error)
                message.error('Login failed')
            }
        }

        if (!isGarageOwnerLoginSuccessful && !isCustomerLoginSuccessful) {
            message.error('Login failed. Please check your credentials and try again.')
        }
    };

    const onFinish = (values: LoginFormValues) => {
        loginUser(values);
    };

    return (
        <Layout>
            <div style={{ minHeight: '80vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <Card className="shadow-sm" style={{ width: 500 }}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
                        <Title level={2}>Login</Title>
                        <Form
                            name="normal_login"
                            initialValues={{ remember: true }}
                            onFinish={onFinish}
                            style={{ width: '100%' }}
                        >
                            <Form.Item
                                name="email"
                                rules={[
                                    { required: true, message: 'Please input your Email!' },
                                    { type: 'email', message: 'Please enter a valid email!' }
                                ]}
                            >
                                <Input prefix={<MailOutlined />} placeholder="Email" />
                            </Form.Item>
                            <Form.Item
                                name="password"
                                rules={[{ required: true, message: 'Please input your Password!' }]}
                            >
                                <Input.Password prefix={<LockOutlined />} placeholder="Password" />
                            </Form.Item>
                            <Form.Item>
                                <Button type="primary" htmlType="submit" style={{ width: '100%' }}>
                                    Log in
                                </Button>
                            </Form.Item>
                        </Form>
                    </div>
                </Card>
            </div>
        </Layout>
    );
}

export default Login;
