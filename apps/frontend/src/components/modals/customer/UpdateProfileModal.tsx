import React, { useState } from 'react';
import { Button, DatePicker, Form, Input, message, Modal } from 'antd';
import axios from 'axios';
import dayjs, { Dayjs } from 'dayjs';

interface UpdCustomerFormValues {
    name: string;
    dob: Dayjs;
    phone: string;
}

interface UpdateProfileModalProps {
    onProfileUpdate: () => void;
}

const UpdateProfileModal: React.FC<UpdateProfileModalProps> = ({ onProfileUpdate }) => {
    const [modalOpen, setModalOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [isModified, setIsModified] = useState(false);
    const [CusId, setCusId] = useState<string | null>(null);
    const [form] = Form.useForm<UpdCustomerFormValues>();

    const customerToken = sessionStorage.getItem('CustomerToken');

    const fetchUserProfile = async () => {
        try {
            setLoading(true);
            const response = await axios.get('/service-vehicleowner/api/customer/profile', {
                headers: {
                    Authorization: `Bearer ${customerToken}`,
                },
            });
            const profileData = response.data.customer;
            console.log(profileData);
            setCusId(profileData.id);
            form.setFieldsValue({
                name: profileData.name,
                dob: dayjs(profileData.dob),
                phone: profileData.phone,
            });
            setIsModified(false);
        } catch (error) {
            console.error('Failed to fetch user profile:', error);
            message.error('Failed to fetch user profile. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleOpenModal = () => {
        setModalOpen(true);
        fetchUserProfile();
    };

    const onFinish = async (values: UpdCustomerFormValues) => {
        if (!customerToken) {
            message.error('You do not have permission to update this Car.');
            return;
        }

        const formattedDob = values.dob.format('YYYY-MM-DD');
        const CusData = {
            id: CusId,
            name: values.name,
            dob: formattedDob,
            phone: values.phone,
        };
        try {
            setLoading(true);
            const response = await axios.put(`/service-vehicleowner/api/customer/update/${CusId}`, CusData, {
                headers: {
                    Authorization: `Bearer ${customerToken}`,
                },
            });
            if (response.status === 201 || response.status === 200) {
                message.success('Profile Updated successfully!');
                setModalOpen(false);
                onProfileUpdate();
            } else {
                message.error('Failed to update your profile. Please try again.');
            }
        } catch (error) {
            console.error('Failed to update profile:', error);
            message.error('Failed to update profile. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleFieldsChange = () => {
        setIsModified(true);
    };

    return (
        <>
            <Button type="primary" style={{ background: 'green' }} onClick={handleOpenModal}>
                Update Profile
            </Button>
            <Modal
                title="Update Profile"
                centered
                open={modalOpen}
                onCancel={() => setModalOpen(false)}
                footer={null}
            >
                <Form
                    form={form}
                    layout="vertical"
                    onFinish={onFinish}
                    onFieldsChange={handleFieldsChange}
                >
                    <Form.Item
                        label="Name"
                        name="name"
                        rules={[{ required: true, message: 'Please input the name!' }]}
                    >
                        <Input placeholder="Enter customer name" />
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
                            { pattern: /^\d{10}$/, message: 'Phone number must be exactly 10 digits!' },
                        ]}
                    >
                        <Input placeholder="Enter phone number" maxLength={10} />
                    </Form.Item>
                    <Form.Item>
                        <Button type="primary" htmlType="submit" style={{ width: '100%' }} loading={loading} disabled={!isModified}>
                            Submit
                        </Button>
                    </Form.Item>
                </Form>
            </Modal>
        </>
    );
};

export default UpdateProfileModal;
