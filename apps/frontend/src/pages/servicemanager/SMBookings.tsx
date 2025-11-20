import React, { useEffect, useState } from 'react';
import { Typography, Button, Table, Tag, message, Modal } from "antd";
import { Content } from "antd/es/layout/layout";
import { CheckSquareOutlined, DeleteOutlined, CloseSquareOutlined } from "@ant-design/icons";
import axios from "axios";
import ViewCarDetailsModal from "../../components/modals/servicemanager/ViewCarDetailsModal.tsx";
import { DatePicker } from 'antd';

const { Title } = Typography;
const { confirm } = Modal;

interface Booking {
    id: number;
    carId: number;
    customerId: number;
    date: string;
    time: number;
    description: string;
    status: string;
    customerName?: string;
    customerEmail?: string;
}

interface CustomerNames {
    [key: number]: {
        name: string;
        email: string;
    }
}

const SMBookings: React.FC = () => {
    const [bookings, setBookings] = useState<Booking[]>([])
    const [customerNames, setCustomerNames] = useState<CustomerNames>({})
    const [currentPage, setCurrentPage] = useState(1)
    const [pageSize, setPageSize] = useState(5)
    const [totalTimeSlots, setTotalTimeSlots] = useState(0)
    const [loading, setLoading] = useState(false)
    const [selectedDate, setSelectedDate] = useState<string | null>(null);

    const serviceManagerToken = sessionStorage.getItem('ServiceManagerToken');

    const fetchBookings = async (page: number, size: number, date: string | null) => {
        setLoading(true);
        try {
            const response = await axios.get(`/sg/api/bookings/${page}/${size}/${date || ''}`, {
                headers: {
                    Authorization: `Bearer ${serviceManagerToken}`,
                },
                withCredentials: true,
            });

            const fetchedBookings = response.data.bookings.map((booking: Booking) => ({
                ...booking,
                customerEmail: customerNames[booking.customerId]?.email,
            })).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

            setBookings(fetchedBookings);
            setTotalTimeSlots(response.data.totalItems);

            const customerIds = [...new Set(fetchedBookings.map((booking: Booking) => booking.customerId))] as number[];

            await fetchCustomerNames(customerIds);

            return fetchedBookings;
        } catch (error) {
            console.error(error);
            message.error('Failed to fetch Bookings.');
        } finally {
            setLoading(false);
        }
    };

    const fetchCustomerNames = async (customerIds: number[]) => {
        const newCustomerNames: CustomerNames = {}
        for (const customerId of customerIds) {
            try {
                const response = await axios.get(`/service-vehicleowner/api/customer/${customerId}`, {
                    headers: {
                        Authorization: `Bearer ${serviceManagerToken}`,
                    },
                    withCredentials: true,
                })
                newCustomerNames[customerId] = {
                    name: response.data.name,
                    email: response.data.email,
                };
            } catch (error) {
                console.error(`Failed to fetch customer name for ID ${customerId}:`, error)
            }
        }
        setCustomerNames(prevNames => ({ ...prevNames, ...newCustomerNames }))
    }

    useEffect(() => {
        if (serviceManagerToken) {
            fetchBookings(currentPage, pageSize, selectedDate);
        }
    }, [serviceManagerToken, currentPage, pageSize, selectedDate]);

    const deleteBooking = (id: number) => {
        confirm({
            title: 'Are you sure you want to delete this Booking?',
            okText: 'Yes',
            okType: 'danger',
            cancelText: 'No',
            onOk: async () => {
                try {
                    await axios.delete(`/sg/api/bookings/${id}`, {
                        headers: {
                            Authorization: `Bearer ${serviceManagerToken}`,
                        },
                    })
                    const updatedBookings = await fetchBookings(currentPage, pageSize, selectedDate)

                    if (updatedBookings.length === 0 && currentPage > 1) {
                        setCurrentPage(currentPage - 1)
                    }
                    message.success('Booking deleted successfully')
                } catch (error) {
                    console.error(error)
                    message.error('Failed to delete Booking.')
                }
            },
        })
    }

    const cancelBooking = (id: number) => {
        const booking = bookings.find(b => b.id === id);
        const customerEmail = customerNames[booking?.customerId || 0]?.email;
        console.log(customerEmail)

        confirm({
            title: 'Are you sure you want to cancel this Booking?',
            okText: 'Yes',
            okType: 'danger',
            cancelText: 'No',
            onOk: async () => {
                    try {
                        await axios.put(`/sg/api/bookings/cancel/${id}/${customerEmail || ''}`, {}, {
                            headers: {
                                Authorization: `Bearer ${serviceManagerToken}`,
                            },
                        });
                        fetchBookings(currentPage, pageSize, selectedDate);
                        message.success('Booking Cancelled');
                    } catch (error) {
                        console.error(error);
                        message.error('Failed to cancel Booking.');
                    }
            },
        })
    }

    const confirmBooking = (id: number) => {
        const booking = bookings.find(b => b.id === id);
        const customerEmail = customerNames[booking?.customerId || 0]?.email;
        console.log(customerEmail)

        confirm({
            title: 'Are you sure you want to confirm this Booking?',
            okText: 'Yes',
            okType: 'danger',
            cancelText: 'No',
            onOk: async () => {
                if (customerEmail) {
                    try {
                        await axios.put(`/sg/api/bookings/confirm/${id}/${customerEmail || ''}`, {}, {
                            headers: {
                                Authorization: `Bearer ${serviceManagerToken}`,
                            },
                        });
                        fetchBookings(currentPage, pageSize, selectedDate);
                        message.success('Booking Confirmed');
                    } catch (error) {
                        console.error(error);
                        message.error('Failed to confirm Booking.');
                    }
                } else {
                    message.error('Customer email not found.');
                }
            },
        })
    }

    const timeLabels: Record<number, string> = {
        9210: "9.00 AM - 10.00 AM",
        10211: "10.00 AM - 11.00 AM",
        11212: "11.00 AM - 12.00 PM",
        1221: "12.00 PM - 1.00 PM",
        122: "1.00 PM - 2.00 PM",
        223: "2.00 PM - 3.00 PM",
        324: "3.00 PM - 4.00 PM",
        425: "4.00 PM - 5.00 PM",
        526: "5.00 PM - 6.00 PM",
    }

    const columns = [
        {
            title: 'Customer',
            dataIndex: 'customerId',
            key: 'customerId',
            render: (customerId: number) => customerNames[customerId]?.name || 'Customer does not Exist',
        },
        {
            title: 'Booking Date',
            dataIndex: 'date',
            key: 'date',
        },
        {
            title: 'Booking Time',
            dataIndex: 'time',
            key: 'time',
            render: (text: number) => timeLabels[text] || text.toString(),
        },
        {
            title: 'Car',
            dataIndex: 'car',
            key: 'car',
            render: (_: any, record: Booking) => (
                <ViewCarDetailsModal carId={record.carId} />
            ),
        },
        {
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            render: (status: string) => {
                let color = ''
                if (status === 'Confirmed') {
                    color = 'green'
                } else if (status === 'Pending') {
                    color = 'blue'
                } else if (status === 'Cancelled') {
                    color = 'red'
                }

                return <Tag color={color}>{status}</Tag>
            },
        },
        {
            title: 'Confirm/Cancel',
            key: 'Confirm/Cancel',
            render: (_: any, record: Booking) => {
                const customerDoesNotExist = !customerNames[record.customerId]?.name;
                return (
                    <span>
                        <Button
                            size="large"
                            style={{ color: "green", marginRight: "10px" }}
                            icon={<CheckSquareOutlined />}
                            onClick={() => confirmBooking(record.id)}
                            disabled={record.status !== 'Pending' || customerDoesNotExist}
                        />
                        <Button
                            size="large"
                            style={{ color: "red" }}
                            icon={<CloseSquareOutlined />}
                            onClick={() => cancelBooking(record.id)}
                            disabled={record.status === 'Cancelled'}
                        />
                    </span>
                );
            },
        },
        {
            title: 'Action',
            key: 'Action',
            render: (_: any, record: Booking) => (
                <Button
                    size="large"
                    style={{ color: "red" }}
                    icon={<DeleteOutlined />}
                    onClick={() => deleteBooking(record.id)}
                    disabled={record.status === 'Pending'}
                />
            ),
        },
    ]

    const data = bookings.map((booking) => ({
        ...booking,
        key: booking.id,
    }))

    const onPaginationChange = (page: number, pageSize: number) => {
        setCurrentPage(page)
        setPageSize(pageSize)
    }

    return (
        <Content className="p-4" style={{display: 'flex', justifyContent: 'center'}}>
            <div style={{padding: '60px 100px 100px', width: '100%'}}>
                <Title level={2} style={{textAlign: 'center'}}>Bookings</Title>
                <br/>
                <div style={{display: 'flex', justifyContent: 'center'}}>
                    <DatePicker
                        style={{marginBottom: '20px', width: '30%'}}
                        onChange={(date, dateString:string) => {
                            setSelectedDate(dateString);
                            fetchBookings(currentPage, pageSize, dateString);
                        }}
                        format="YYYY-MM-DD"
                    />
                </div>
                <br/>
                <Table
                    loading={loading}
                    dataSource={data}
                    columns={columns}
                    pagination={{
                        current: currentPage,
                        pageSize: pageSize,
                        total: totalTimeSlots,
                        onChange: onPaginationChange,
                    }}
                />
            </div>
        </Content>
    )
}

export default SMBookings;
