import React, { useEffect, useState } from 'react';
import { Button, Layout, message, Modal, Table, Typography } from "antd";
import AddServiceManagerModal from "../../components/modals/superadmin/AddServiceManagerModal.tsx";
import axios from "axios";
import { DeleteOutlined } from "@ant-design/icons";

const { Content } = Layout;
const { Title } = Typography;
const { confirm } = Modal;

interface ServiceManager {
    id: string;
    name: string;
    email: string;
    phone: string;
    age: number;
}

const ServiceManagers: React.FC = () => {
    const [serviceManagers, setServiceManagers] = useState<ServiceManager[]>([]);
    const [loading, setLoading] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const pageSize = 8;

    const superAdminToken = sessionStorage.getItem('SuperAdminToken');

    const fetchServiceManagers = async () => {
        setLoading(true);
        try {
            const response = await axios.get("/service-garageowner/api/servicemanager/getAllSM", {
                headers: {
                    Authorization: `Bearer ${superAdminToken}`,
                },
            });
            setServiceManagers(response.data);
            setLoading(false);
        } catch (error) {
            console.error(error);
            message.error('Failed to fetch service managers.');
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchServiceManagers();
    }, [superAdminToken]);

    const deleteServiceManager = (id: string) => {
        confirm({
            title: 'Are you sure you want to delete this service manager?',
            okText: 'Yes',
            okType: 'danger',
            cancelText: 'No',
            onOk: async () => {
                try {
                    await axios.delete(`/service-garageowner/api/servicemanager/delete/${id}`, {
                        headers: {
                            Authorization: `Bearer ${superAdminToken}`,
                        },
                    });
                    message.success('Service Manager deleted successfully!');
                    fetchServiceManagers();
                } catch (error) {
                    console.error(error);
                    message.error('Failed to delete service manager.');
                }
            },
            onCancel() {
                console.log('Cancel');
            },
        });
    };

    const columns = [
        {
            title: 'Name',
            dataIndex: 'name',
            key: 'name',
        },
        {
            title: 'Email',
            dataIndex: 'email',
            key: 'email',
        },
        {
            title: 'Phone',
            dataIndex: 'phone',
            key: 'phone',
        },
        {
            title: 'DOB',
            dataIndex: 'dob',
            key: 'dob',
        },
        {
            title: 'Action',
            key: 'action',
            render: (_: any, record: ServiceManager) => (
                <Button
                    size="large"
                    style={{ color: "red" }}
                    icon={<DeleteOutlined />}
                    onClick={() => deleteServiceManager(record.id)}
                />
            ),
        },
    ];

    return (
        <Content className="p-4" style={{ display: 'flex', justifyContent: 'center' }}>
            <div style={{ padding: '60px 100px 100px', width: '100%' }}>
                <Title level={2} style={{ textAlign: 'center' }}>Service Managers</Title>
                <br />
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
                    <AddServiceManagerModal onSMAdd={fetchServiceManagers} />
                </div>
                <br />
                <Table
                    dataSource={serviceManagers}
                    columns={columns}
                    rowKey="id"
                    loading={loading}
                    pagination={{
                        current: currentPage,
                        pageSize: pageSize,
                        total: serviceManagers.length,
                        onChange: (page) => setCurrentPage(page),
                        showSizeChanger: false,
                    }}
                />
            </div>
        </Content>
    );
};

export default ServiceManagers;
