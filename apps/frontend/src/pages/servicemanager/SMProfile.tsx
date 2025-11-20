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
import UpdateSMProfileModal from "../../components/modals/servicemanager/UpdateSMProfileModal.tsx";
import {Content} from "antd/es/layout/layout";

const {Title} = Typography;

interface ServiceManager {
    id: number;
    name: string;
    email: string;
    phone: string;
    dob: string;
    role: string;
}

const SmProfile: React.FC = () => {

    const [form] = Form.useForm();
    const [serviceManager, setServiceManager] = useState<ServiceManager | null>(null);

    const serviceManagerToken = sessionStorage.getItem('ServiceManagerToken');


    const fetchUserProfile = async () => {
        try {
            const response = await axios.get('/service-garageowner/api/servicemanager/profile', {
                headers: {
                    Authorization: `Bearer ${serviceManagerToken}`,
                },
            });
            const profileData = response.data.serviceManager;
            setServiceManager(profileData);
        } catch (error) {
            console.error(error);
            message.error('Failed to fetch user profile:');
        }
    };

    useEffect(() => {
        fetchUserProfile();
    }, [serviceManagerToken]);

    const handleChangePassword = async (values: any) => {

        const pwdata = {
            oldpassword: values.oldpassword,
            newpassword: values.newpassword,
        }

        try {
            const response = await axios.put(`/service-garageowner/api/servicemanager/updatepw/${serviceManager?.id}`, pwdata, {
                headers: {
                    Authorization: `Bearer ${serviceManagerToken}`,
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
                                <Title level={3} style={{marginTop: '16px'}}>{serviceManager?.name}</Title>
                                <Typography.Text type="secondary">{serviceManager?.role}</Typography.Text>
                            </div>
                        </Card>
                    </Col>
                    <Col xs={24} sm={24} md={16} lg={16} xl={16}>
                        <Card title="Profile Information">
                            <Descriptions layout="vertical" column={{xs: 1, sm: 2, md: 2}}>
                                <Descriptions.Item label="Email">{serviceManager?.email}</Descriptions.Item>
                                <Descriptions.Item label="Phone">{serviceManager?.phone}</Descriptions.Item>
                                <Descriptions.Item label="Age">{serviceManager?.dob}</Descriptions.Item>
                                <Descriptions.Item label="Position">{serviceManager?.role}</Descriptions.Item>
                            </Descriptions>
                            <br/>
                            <UpdateSMProfileModal onProfileUpdate={fetchUserProfile}/>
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

export default SmProfile;