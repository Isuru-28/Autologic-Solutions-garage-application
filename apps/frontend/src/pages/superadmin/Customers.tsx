import { Layout, message, Modal, Table, Typography, Button } from "antd";
import axios from "axios";
import { DeleteOutlined } from "@ant-design/icons";
import { useEffect, useState } from "react";

const { Content } = Layout;
const { Title } = Typography;
const { confirm } = Modal;

interface Customer {
    id: string;
    name: string;
    email: string;
    phone: string;
    age: number;
}

const Customers: React.FC = () => {
    const [customers, setCustomers] = useState<Customer[]>([]);
    const [loading, setLoading] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const pageSize = 5;

    const superAdminToken = sessionStorage.getItem('SuperAdminToken');

    const fetchCustomers = async () => {
        setLoading(true);
        try {
            const response = await axios.get("/service-vehicleowner/api/customer/", {
                headers: {
                    Authorization: `Bearer ${superAdminToken}`,
                },
            });
            setCustomers(response.data);
            setLoading(false);
        } catch (error) {
            console.error(error);
            message.error('Failed to fetch customers.');
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCustomers();
    }, [superAdminToken]);

    const deleteCustomer = (id: string) => {
        confirm({
            title: 'Are you sure you want to delete this customer?',
            okText: 'Yes',
            okType: 'danger',
            cancelText: 'No',
            onOk: async () => {
                try {
                    await axios.delete(`/service-vehicleowner/api/customer/delete/${id}`, {
                        headers: {
                            Authorization: `Bearer ${superAdminToken}`,
                        },
                    });
                    message.success('Customer deleted successfully!');
                    fetchCustomers();
                } catch (error) {
                    console.error(error);
                    message.error('Failed to delete customer.');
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
            render: (_: any, record: Customer) => (
                <Button
                    size="large"
                    style={{ color: "red" }}
                    icon={<DeleteOutlined />}
                    onClick={() => deleteCustomer(record.id)}
                />
            ),
        },
    ];

    return (
        <Content className="p-4" style={{ display: 'flex', justifyContent: 'center' }}>
            <div style={{ padding: '60px 100px 100px', width: '100%' }}>
                <Title level={2} style={{ textAlign: 'center' }}>Customers</Title>
                <br />
                <Table
                    dataSource={customers}
                    columns={columns}
                    rowKey="id"
                    loading={loading}
                    pagination={{
                        current: currentPage,
                        pageSize: pageSize,
                        total: customers.length,
                        onChange: (page) => setCurrentPage(page),
                        showSizeChanger: false,
                    }}
                />
            </div>
        </Content>
    );
};

export default Customers;
