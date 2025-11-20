import React, {useState} from 'react';
import {Form, Input, Button, message, Modal, DatePicker} from 'antd';
import axios from 'axios';
import dayjs from "dayjs";


interface AddServiceManagerFormValues {
    name: string;
    dob: string;
    phone: string;
    email: string;
    password: string;
    role: string;
}

interface AddServiceManagerModalProps {
    onSMAdd: () => void;
}

const AddServiceManagerModal: React.FC<AddServiceManagerModalProps> = ({onSMAdd}) => {
    const [modalOpen, setModalOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const superAdminToken = sessionStorage.getItem('SuperAdminToken');
    const [form] = Form.useForm();

    const onFinish = async (values: AddServiceManagerFormValues) => {
        if (!superAdminToken) {
            message.error('You do not have permission to add a service manager.');
            return;
        }

        const formattedDob = dayjs(values.dob).format('YYYY-MM-DD');
        const managerData = {
            name: values.name,
            dob: formattedDob,
            phone: values.phone,
            email: values.email,
            password: values.password,
            role: 'ServiceManager'
        };

        setLoading(true);

        try {
            const response = await axios.post('/service-garageowner/api/servicemanager/add', managerData,
                {
                    headers: {
                        Authorization: `Bearer ${superAdminToken}`,
                    },
                }
            );

            if (response.status === 201 || response.status === 200)  {
                message.success('Service Manager added successfully!');
                setModalOpen(false);
                onSMAdd();
            } else {
                message.error('Failed to add service manager. Please try again.');
            }
        } catch (error) {
            console.error(error);
            message.error('Failed to add service manager. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleOpenModal = () => {
        setModalOpen(true);
        form.resetFields();
    };

    return (
        <>
            <Button type="primary" size="large" onClick={handleOpenModal}>
                Add Service Manager
            </Button>
            <Modal
                title="Add Service Manager"
                centered
                open={modalOpen}
                onCancel={() => setModalOpen(false)}
                footer={null}
            >
                <Form
                    form={form}
                    layout="vertical"
                    onFinish={onFinish}
                >
                    <Form.Item
                        label="Name"
                        name="name"
                        rules={[{ required: true, message: 'Please input the name!' }]}
                    >
                        <Input placeholder="Enter service manager's name" />
                    </Form.Item>

                    <Form.Item
                        label="Date of Birth"
                        name="dob"
                        rules={[{ required: true, message: 'Please input your date of birth!' }]}
                    >
                        <DatePicker
                            placeholder="Select date of birth"
                            style={{ width: '100%' }}
                            disabledDate={(current) => current && current > dayjs().endOf('day')}
                        />
                    </Form.Item>

                    <Form.Item
                        label="Phone Number"
                        name="phone"
                        rules={[
                            { required: true, message: 'Please input the phone number!' },
                            { pattern: /^\d{10}$/, message: 'Phone number must be exactly 10 digits!' }
                        ]}
                    >
                        <Input placeholder="Enter phone number" maxLength={10}/>
                    </Form.Item>

                    <Form.Item
                        label="Email"
                        name="email"
                        rules={[
                            { required: true, message: 'Please input the email!' },
                            { type: 'email', message: 'Please enter a valid email!' }
                        ]}
                    >
                        <Input placeholder="Enter email address" />
                    </Form.Item>

                    <Form.Item
                        label="Password"
                        name="password"
                        rules={[
                            { required: true, message: 'Please input the password!' },
                            { min: 8, message: 'Password must be at least 8 characters long!' }
                        ]}
                    >
                        <Input.Password placeholder="Enter password" />
                    </Form.Item>

                    <Form.Item>
                        <Button type="primary" htmlType="submit" style={{ width: '100%' }} loading={loading}>
                            Submit
                        </Button>
                    </Form.Item>
                </Form>
            </Modal>
        </>
    );
};

export default AddServiceManagerModal;
