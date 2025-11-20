import React, {useEffect, useState} from 'react';
import {
    Avatar,
    Button,
    Card,
    Col,
    Descriptions,
    Form,
    Input,
    message,
    Row,
    Typography
} from "antd";
import {LockOutlined, UserOutlined} from "@ant-design/icons";
import axios from "axios";
import {Content} from "antd/es/layout/layout";
import UpdateProfileModal from "../../components/modals/customer/UpdateProfileModal.tsx";

const {Title} = Typography;

interface Customer {
    id: number;
    name: string;
    email: string;
    phone: string;
    dob: string;
    role: string;
}

const Profile: React.FC = () => {

    const [form] = Form.useForm();
    const [customer, setCustomer] = useState<Customer | null>(null);

    const customerToken = sessionStorage.getItem('CustomerToken');


    const fetchUserProfile = async () => {
        try {
            const response = await axios.get('/service-vehicleowner/api/customer/profile', {
                headers: {
                    Authorization: `Bearer ${customerToken}`,
                },
            });
            const profileData = response.data.customer;
            setCustomer(profileData);
        } catch (error) {
            console.error(error);
            message.error('Failed to fetch user profile:');
        }
    };

    useEffect(() => {
        fetchUserProfile();
    }, [customerToken]);

    const handleChangePassword = async (values: any) => {

        const pwdata = {
            oldpassword: values.oldpassword,
            newpassword: values.newpassword,
        }

        try {
            const response = await axios.put(`/service-vehicleowner/api/customer/updatepw/${customer?.id}`, pwdata, {
                headers: {
                    Authorization: `Bearer ${customerToken}`,
                },
            });

            message.success('Password changed successfully!');
            console.log('Updated Service Manager:', response.data);
            form.resetFields(['oldpassword', 'newpassword', 'confirmPassword']);
        } catch (error) {
            console.error(error);
            message.error('Failed to change password. Please check your old password.');
        }
    };

    return (
        <Content className="p-4" style={{display: 'flex', justifyContent: 'center'}}>
            <div style={{padding: '60px 100px 100px', width: '100%'}}>
                <Title level={2} style={{textAlign: 'center'}}>Profile</Title>
                <br/>
                <br/>
                <Row gutter={[24, 24]} justify="center">
                    <Col xs={24} sm={24} md={8} lg={8} xl={8}>
                        <Card>
                            <div style={{textAlign: 'center'}}>
                                <Avatar size={128} icon={<UserOutlined/>}/>
                                <Title level={3} style={{marginTop: '16px'}}>{customer?.name}</Title>
                                <Typography.Text type="secondary">{customer?.role}</Typography.Text>
                            </div>
                        </Card>
                    </Col>
                    <Col xs={24} sm={24} md={16} lg={16} xl={16}>
                        <Card title="Profile Information">
                            <Descriptions layout="vertical" column={{xs: 1, sm: 2, md: 2}}>
                                <Descriptions.Item label="Email">{customer?.email}</Descriptions.Item>
                                <Descriptions.Item label="Phone">{customer?.phone}</Descriptions.Item>
                                <Descriptions.Item label="DOB">{customer?.dob}</Descriptions.Item>
                                <Descriptions.Item label="Position">{customer?.role}</Descriptions.Item>
                            </Descriptions>
                            <br/>
                            <UpdateProfileModal onProfileUpdate={fetchUserProfile}/>
                        </Card>
                    </Col>
                </Row>
                <br/>
                <br/>
                <Row justify="center">
                    <Col xs={24} sm={24} md={24} lg={24} xl={10}>
                        <Card>
                            <div style={{textAlign: 'center'}}>
                                <Form
                                    form={form}
                                    name="normal_signup"
                                    initialValues={{remember: true}}
                                    onFinish={handleChangePassword}
                                    style={{width: '100%'}}
                                >
                                    <Form.Item
                                        name="oldpassword"
                                        rules={[{required: true, message: 'Please input your Old Password!'}]}
                                    >
                                        <Input.Password prefix={<LockOutlined/>} placeholder="Old Password"/>
                                    </Form.Item>
                                    <Form.Item
                                        name="newpassword"
                                        rules={[{required: true, message: 'Please input your New Password!'}]}
                                    >
                                        <Input.Password prefix={<LockOutlined/>} placeholder="New Password"/>
                                    </Form.Item>
                                    <Form.Item
                                        name="confirmPassword"
                                        dependencies={['password']}
                                        rules={[
                                            {required: true, message: 'Please confirm your New password!'},
                                            ({getFieldValue}) => ({
                                                validator(_, value) {
                                                    if (!value || getFieldValue('newpassword') === value) {
                                                        return Promise.resolve();
                                                    }
                                                    return Promise.reject(new Error('The two passwords do not match!'));
                                                },
                                            }),
                                        ]}
                                    >
                                        <Input.Password prefix={<LockOutlined/>} placeholder="Confirm New Password"/>
                                    </Form.Item>
                                    <Form.Item>
                                        <Button type="primary" htmlType="submit" style={{width: '100%'}}>
                                            Change Password
                                        </Button>
                                    </Form.Item>
                                </Form>
                            </div>
                        </Card>
                    </Col>
                </Row>
            </div>
        </Content>
    );
}

export default Profile;