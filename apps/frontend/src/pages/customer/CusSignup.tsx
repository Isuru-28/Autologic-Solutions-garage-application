import React from 'react';
import {Form, Input, Button, Card, Typography, Flex, message, DatePicker} from 'antd';
import {UserOutlined, LockOutlined, MailOutlined, PhoneOutlined, CalendarOutlined} from '@ant-design/icons';
import {Link, useNavigate} from 'react-router-dom';
import axios from 'axios';
import dayjs from "dayjs";

const {Title} = Typography;

interface SignupFormValues {
    name: string;
    dob: string;
    phone: string;
    email: string;
    password: string;
    confirmPassword: string;
    role: string;
}

const CusSignup: React.FC = () => {

    const navigate = useNavigate();

    const onFinish = async (values: SignupFormValues) => {
        const formattedDob = dayjs(values.dob).format('YYYY-MM-DD');
        const customerData = {
            name: values.name,
            dob: formattedDob,
            phone: values.phone,
            email: values.email,
            password: values.password,
            role: 'Customer'
        };

        try {
            const response = await axios.post('/service-vehicleowner/api/customer/register', customerData);

            if (response.status === 201 || response.status === 200) {
                message.success('Registration successful!');
                navigate('/login');
            } else {
                message.error('Registration failed');
            }
        } catch (error) {
            console.error(error);
            message.error('Email Already Exists!');
        }
    };

    return (
        <Flex style={{minHeight: '80vh'}} justify="center" align="center">
            <Card className="shadow-sm" style={{width: 400}}>
                <Flex vertical align="center" gap="middle">
                    <Title level={2}>Sign Up</Title>
                    <Form
                        name="normal_signup"
                        initialValues={{remember: true}}
                        onFinish={onFinish}
                        style={{width: '100%'}}
                    >
                        <Form.Item
                            name="name"
                            rules={[{required: true, message: 'Please input your Name!'}]}
                        >
                            <Input prefix={<UserOutlined/>} placeholder="Name"/>
                        </Form.Item>
                        <Form.Item
                            name="dob"
                            rules={[{ required: true, message: 'Please input your date of birth!' }]}
                        >
                            <DatePicker
                                placeholder="Date of birth"
                                style={{ width: '100%' }}
                                disabledDate={(current) => current && current > dayjs().endOf('day')}
                                suffixIcon={<CalendarOutlined />}
                            />
                        </Form.Item>
                        <Form.Item
                            name="phone"
                            rules={[
                                {required: true, message: 'Please input the phone number!'},
                                {pattern: /^\d{10}$/, message: 'Phone number must be exactly 10 digits!'}
                            ]}
                        >
                            <Input prefix={<PhoneOutlined/>} placeholder="Phone" maxLength={10}/>
                        </Form.Item>
                        <Form.Item
                            name="email"
                            rules={[
                                {required: true, message: 'Please input your Email!'},
                                {type: 'email', message: 'Please enter a valid email!'}
                            ]}
                        >
                            <Input prefix={<MailOutlined/>} placeholder="Email"/>
                        </Form.Item>
                        <Form.Item
                            name="password"
                            rules={[
                                {required: true, message: 'Please input your Password!'},
                                { min: 8, message: 'Password must be at least 8 characters long!' }
                            ]}
                        >
                            <Input.Password prefix={<LockOutlined/>} placeholder="Password"/>
                        </Form.Item>
                        <Form.Item
                            name="confirmPassword"
                            dependencies={['password']}
                            rules={[
                                {required: true, message: 'Please confirm your password!'},
                                ({getFieldValue}) => ({
                                    validator(_, value) {
                                        if (!value || getFieldValue('password') === value) {
                                            return Promise.resolve();
                                        }
                                        return Promise.reject(new Error('The two passwords do not match!'));
                                    },
                                }),
                            ]}
                        >
                            <Input.Password prefix={<LockOutlined/>} placeholder="Confirm Password"/>
                        </Form.Item>
                        <Form.Item>
                            <Button type="primary" htmlType="submit" style={{width: '100%'}}>
                                Sign Up
                            </Button>
                        </Form.Item>
                        <Flex justify="center">
                            Already have an account? <Link to="/login">Log in</Link>
                        </Flex>
                    </Form>
                </Flex>
            </Card>
        </Flex>
    );
}

export default CusSignup;
