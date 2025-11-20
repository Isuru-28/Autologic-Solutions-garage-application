import React, {useEffect, useState} from 'react';
import {Typography, Table, Tag, message} from "antd";
import AddBookingModal from "../../components/modals/customer/AddBookingModal.tsx";
import axios from "axios";

const {Title} = Typography;

interface Booking {
    id: number;
    carId: number;
    customerId: number;
    date: string;
    time: number;
    description: string;
    status: string;
}

interface Car {
    id: number
    make: string
    model: string
}

const Bookings: React.FC = () => {
    const [customerId, setCustomerId] = useState(0);
    const [cars, setCars] = useState<Record<number, Car>>({})
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [loading, setLoading] = useState(false);

    const customerToken = sessionStorage.getItem("CustomerToken");

    const fetchUserProfile = async () => {
        try {
            const response = await axios.get('/service-vehicleowner/api/customer/profile', {
                headers: {
                    Authorization: `Bearer ${customerToken}`,
                },
            });
            console.log(response.data.customer);
            const profileData = response.data.customer;
            if (profileData && profileData.id) {
                setCustomerId(profileData.id);
            } else {
                message.error('Failed to retrieve customer id.');
            }
        } catch (error) {
            console.error('Failed to fetch user profile:', error);
        }
    };

    useEffect(() => {
        fetchUserProfile();
    }, [customerToken]);

    const fetchBookings = async (customerId: number) => {
        setLoading(true)
        try {
            const response = await axios.get(`/sg/api/bookings/customer/${customerId}`, {
                headers: {
                    Authorization: `Bearer ${customerToken}`,
                },
                withCredentials: true,
            })
            const fetchedBookings = response.data.bookings.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
            setBookings(fetchedBookings)

            const carIds = [...new Set(fetchedBookings.map((booking: Booking) => booking.carId))] as number[];

            await fetchCarDetails(carIds)
        } catch (error) {
            console.error(error)
            message.error('Failed to fetch Bookings.')
        } finally {
            setLoading(false)
        }
    }

    const fetchCarDetails = async (carIds: number[]) => {
        const newCars: Record<number, Car> = {}
        for (const carId of carIds) {
            try {
                const response = await axios.get(`/sv/api/car/${carId}`, {
                    headers: {
                        Authorization: `Bearer ${customerToken}`,
                    },
                    withCredentials: true,
                })
                const carData = response.data.car
                newCars[carId] = {
                    id: carId,
                    make: carData.make,
                    model: carData.model
                }
            } catch (error) {
                console.error(`Failed to fetch car details for ID ${carId}:`, error)
            }
        }
        setCars(prevCars => ({ ...prevCars, ...newCars }))
    }


    useEffect(() => {
        fetchBookings(customerId);
    }, [customerId]);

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
    };


    const columns = [
        {
            title: 'Car',
            key: 'car',
            render: (_: any, record: Booking) => {
                const car = cars[record.carId]
                return <span>{car ? `${car.make} ${car.model}` :''}</span>
            },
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
            title: 'Description of Fault',
            dataIndex: 'description',
            key: 'description',
            render: (text: number) => timeLabels[text] || text.toString(),
        },
        {
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            render: (status: string) => {
                let color = '';
                if (status === 'Confirmed') {
                    color = 'green';
                } else if (status === 'Pending') {
                    color = 'blue';
                } else if (status === 'Cancelled') {
                    color = 'red';
                }

                return <Tag color={color}>{status}</Tag>;
            },
        },

    ];

    const data = bookings.map((booking) => ({
        ...booking,
        key: booking.id,
    }));

    return (
        <div style={{padding: '60px 100px 100px'}}>
            <Title level={2} style={{textAlign: 'center'}}>My Bookings</Title>
            <br/>
            <div style={{display: 'flex', justifyContent: 'center', marginBottom: '20px'}}>
                <AddBookingModal onBookingAdd={() => fetchBookings(customerId)}/>
            </div>
            <br/>

            <Table
                columns={columns}
                dataSource={data}
                pagination={{pageSize: 5}}
                loading={loading}
            />
        </div>
    );
}

export default Bookings;
