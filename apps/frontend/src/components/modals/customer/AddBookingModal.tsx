import React, {useEffect, useState} from 'react';
import {Button, Modal, Form, Input, DatePicker, Select, message} from 'antd';
import axios from "axios";
import dayjs from 'dayjs';

const {Option} = Select;

interface Car {
    id: number;
    make: string;
    model: string;
    manYear: number;
    licensePlate: string;
    chassisNo: string;
    engineNo: string;
    image: string;
}

interface TimeSlot {
    id: number;
    date: string;
    time: number;
    carCount: number;
}

interface AddBookingFormValues {
    carId: number;
    customerId: number;
    date: string;
    time: number;
    description: string;
    status: string;
}

interface AddBookingModalProps {
    onBookingAdd: () => void;
}

const AddBookingModal: React.FC<AddBookingModalProps> = ({onBookingAdd}) => {
    const [car, setCar] = useState<Car[]>([]);
    const [timeSlot, setTimeSlot] = useState<TimeSlot[]>([]);
    const [modalOpen, setModalOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [selectedTime, setSelectedTime] = useState<number | null>(null);
    const [selectedDate, setSelectedDate] = useState<string | null>(null);
    const [availableSlots, setAvailableSlots] = useState<number>(0);
    const [customerId, setCustomerId] = useState<number | null>(null);
    const [formValid, setFormValid] = useState<boolean>(false);
    const [form] = Form.useForm();

    const customerToken = sessionStorage.getItem('CustomerToken');

    const fetchCars = async () => {
        setLoading(true);
        try {
            const response = await axios.get("/sv/api/customer/cars", {
                headers: {
                    Authorization: `Bearer ${customerToken}`,
                },
                withCredentials: true,
            });
            console.log(response.data);
            const fetchedCars = response.data.cars.map(cars => cars.car);
            setCar(fetchedCars);
            setLoading(false);
        } catch (error) {
            console.error(error);
            message.error('Failed to fetch cars.');
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCars();
    }, [customerToken]);

    const fetchUserProfile = async () => {
        try {
            const response = await axios.get('/service-vehicleowner/api/customer/profile', {
                headers: {
                    Authorization: `Bearer ${customerToken}`,
                },
            });
            const profileData = response.data.customer;
            if (profileData && profileData.id) {
                setCustomerId(profileData.id);
            } else {
                message.error('Failed to retrieve user name.');
            }
        } catch (error) {
            console.error('Failed to fetch user profile:', error);
        }
    };

    useEffect(() => {
        fetchUserProfile();
    },[customerToken]);

    const fetchAvailableTime = async (time: number, date: string) => {
        setLoading(true);
        try {
            const response = await axios.get(`/sg/api/timeslot/get/${date}/${time}`, {
                headers: {
                    Authorization: `Bearer ${customerToken}`,
                },
                withCredentials: true,
            });
            console.log(response.data.timeSlot);
            const fetchedTimeSlot = response.data.timeSlot;
            setTimeSlot(fetchedTimeSlot);
            const calculatedAvailableSlots = fetchedTimeSlot.carCount;
            setAvailableSlots(calculatedAvailableSlots);
            form.setFieldsValue({availableSlots: calculatedAvailableSlots});
            setFormValid(calculatedAvailableSlots > 0);
            setLoading(false);
        } catch (error) {
            console.error(error);
            message.error('Appointments are not open at this time');
            form.setFieldsValue({availableSlots: 'N/A'});
            setLoading(false);
            setFormValid(false);
        }
    };

    useEffect(() => {
        console.log('Updated Available Slots:', availableSlots);
    }, [availableSlots]);

    const handleOpenModal = () => {
        setModalOpen(true);
        setSelectedTime(null);
        setTimeSlot([]);
        setAvailableSlots(0);
        setFormValid(false);
        form.resetFields();
    };

    const handleTimeChange = (time: number) => {
        setSelectedTime(time);
        if (selectedDate) {
            const formattedDate = dayjs(selectedDate).format('YYYY-MM-DD');
            fetchAvailableTime(time, formattedDate);
        } else {
            setSelectedTime(null);
        }
    };

    const handleDateChange = (date: string) => {
        setSelectedDate(date);
        if (selectedTime) {
            fetchAvailableTime(selectedTime, date);
        } else {
            form.setFieldsValue({availableSlots: 0});
        }
    };

    const onFinish = async (values: AddBookingFormValues) => {
        if (!customerToken) {
            message.error('You do not have permission to add a Booking.');
            return;
        }
        const formattedDate = dayjs(values.date).format('YYYY-MM-DD');

        const BookingData = {
            carId: values.carId,
            customerId: customerId,
            date: formattedDate,
            time: values.time,
            description: values.description,
        };

        setLoading(true);

        try {
            const response = await axios.post('/sg/api/bookings', BookingData, {
                headers: {
                    Authorization: `Bearer ${customerToken}`
                },
            });
            if (response.status === 201 || response.status === 200) {
                message.success('Booking added successfully!');
                setModalOpen(false);
                onBookingAdd();
            } else {
                message.error('Failed to add Booking. Please try again.');
            }
        } catch (error) {
            console.error(error);
            message.error('Adding Booking failed');
            const formattedDateForFetch = dayjs(values.date).format('YYYY-MM-DD');
            await fetchAvailableTime(values.time, formattedDateForFetch);
            form.setFieldsValue({ availableSlots: availableSlots });

        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <Button type="primary" size="large" onClick={handleOpenModal}>
                Book Now!
            </Button>
            <Modal
                title="Add Booking"
                centered
                open={modalOpen}
                onCancel={() => setModalOpen(false)}
                footer={null}
            >
                <Form form={form} layout="vertical" onFinish={onFinish}>
                    <Form.Item
                        label="Select Car"
                        name="carId"
                        rules={[{required: true, message: 'Please select a car!'}]}
                    >
                        <Select placeholder="Choose a car">
                            {car.map((car) => (
                                <Option key={car.id}
                                        value={car.id}>{`${car.make} ${car.model}`}</Option>
                            ))}
                        </Select>
                    </Form.Item>

                    <Form.Item
                        label="Date"
                        name="date"
                        rules={[{required: true, message: 'Please select a date!'}]}
                    >
                        <DatePicker
                            style={{width: '100%'}}
                            placeholder="Select booking date"
                            onChange={handleDateChange}
                            disabledDate={(current) => current && current < dayjs().startOf('day')}
                        />
                    </Form.Item>

                    <Form.Item
                        label="Time"
                        name="time"
                        rules={[{required: true, message: 'Please select a time!'}]}
                    >
                        <Select placeholder="Choose a time!" onChange={handleTimeChange}>
                            <Option value={9210}>9.00 AM - 10.00 AM</Option>
                            <Option value={10211}>10.00 AM - 11.00 AM</Option>
                            <Option value={11212}>11.00 AM - 12.00 PM</Option>
                            <Option value={1221}>12.00 PM - 1.00 PM</Option>
                            <Option value={122}>1.00 PM - 2.00 PM</Option>
                            <Option value={223}>2.00 PM - 3.00 PM</Option>
                            <Option value={324}>3.00 PM - 4.00 PM</Option>
                            <Option value={425}>4.00 PM - 5.00 PM</Option>
                            <Option value={526}>5.00 PM - 6.00 PM</Option>
                        </Select>
                    </Form.Item>

                    <Form.Item
                        label="Available Slots"
                        name="availableSlots"
                    >
                        <Input value={availableSlots} readOnly style={{width: '10%'}}/>
                    </Form.Item>

                    <Form.Item
                        label="Description of Fault"
                        name="description"
                        rules={[{required: false, message: 'Please describe the fault!'}]}
                    >
                        <Input.TextArea rows={4} placeholder="Describe the fault"/>
                    </Form.Item>

                    <Form.Item>
                        <Button type="primary" htmlType="submit" style={{width: '100%'}} disabled={!formValid}
                                loading={loading}>
                            Submit
                        </Button>
                    </Form.Item>
                </Form>
            </Modal>
        </>
    );
}

export default AddBookingModal;
