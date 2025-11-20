import React, { useState } from 'react';
import { Button, Modal, Form, InputNumber, Select, message, DatePicker } from 'antd';
import axios from "axios";
import dayjs from 'dayjs';

const { Option } = Select;

interface AddTimeSlotFormValues {
    date: string;
    time: number;
    carCount: number;
}

interface AddTimeslotModalProps {
    onAddTimeSlot: () => void;
}

const AddTimeSlotModal: React.FC<AddTimeslotModalProps> = ({ onAddTimeSlot }) => {
    const [modalOpen, setModalOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [form] = Form.useForm();
    const [availableTimesForDate, setAvailableTimesForDate] = useState<number[]>([]);
    const [bookedTimes, setBookedTimes] = useState<number[]>([]); // New state for booked times

    const serviceManagerToken = sessionStorage.getItem('ServiceManagerToken');

    const allTimes = [
        { label: "9.00 AM - 10.00 AM", value: 9210 },
        { label: "10.00 AM - 11.00 AM", value: 10211 },
        { label: "11.00 AM - 12.00 PM", value: 11212 },
        { label: "12.00 PM - 1.00 PM", value: 1221 },
        { label: "1.00 PM - 2.00 PM", value: 122 },
        { label: "2.00 PM - 3.00 PM", value: 223 },
        { label: "3.00 PM - 4.00 PM", value: 324 },
        { label: "4.00 PM - 5.00 PM", value: 425 },
        { label: "5.00 PM - 6.00 PM", value: 526 }
    ];

    const fetchTimesForDate = async (date: string) => {
        try {
            const response = await axios.get(`/sg/api/timeslot/get/${date}`, {
                headers: { Authorization: `Bearer ${serviceManagerToken}` },
            });

            const timeSlot = response.data.timeSlots;

            if (Array.isArray(timeSlot)) {
                const booked = timeSlot.map((slot: { time: number }) => slot.time);
                console.log("Booked times: " + booked);
                setBookedTimes(booked);
                const availableTimes = allTimes.filter(time => !booked.includes(time.value)).map(time => time.value);
                setAvailableTimesForDate(availableTimes);
            } else {
                console.error("Expected an array for time slots, received:", timeSlot);
                // message.error("Error: Unexpected response format for time slots.");
                setAvailableTimesForDate(allTimes.map(time => time.value));
            }
        } catch (error) {
            console.error("Failed to fetch time slots for the date:", error);
        }
    };

    const onFinish = async (values: AddTimeSlotFormValues) => {
        if (!serviceManagerToken) {
            message.error('You do not have permission to add a Timeslot.');
            return;
        }

        const formattedDate = dayjs(values.date).format('YYYY-MM-DD');
        const TimeslotData = {
            date: formattedDate,
            time: values.time,
            carCount: values.carCount,
        };

        setLoading(true);

        try {
            const response = await axios.post('/sg/api/timeslot', TimeslotData, {
                headers: { Authorization: `Bearer ${serviceManagerToken}` },
            });
            if (response.status === 201 || response.status === 200) {
                message.success('Timeslot added successfully!');
                setModalOpen(false);
                onAddTimeSlot();
            } else {
                message.error('Failed to add Timeslot. Please try again.');
            }
        } catch (error) {
            console.error(error);
            message.error('Adding timeslot failed');
        } finally {
            setLoading(false);
        }
    };

    const handleDateChange = (date: any) => {
        if (date) {
            const formattedDate = dayjs(date).format('YYYY-MM-DD');
            fetchTimesForDate(formattedDate);
            form.setFieldsValue({ time: null });
        } else {
            setAvailableTimesForDate(allTimes.map(time => time.value));
        }
    };

    const handleOpenModal = () => {
        setModalOpen(true);
        form.resetFields();
        setAvailableTimesForDate(allTimes.map(time => time.value));
        setBookedTimes([]);
    };

    return (
        <>
            <Button type="primary" size="large" onClick={handleOpenModal}>
                Add Time Slot
            </Button>
            <Modal
                title="Add Time Slot"
                centered
                open={modalOpen}
                onCancel={() => setModalOpen(false)}
                footer={null}
            >
                <Form layout="vertical" onFinish={onFinish} form={form}>
                    <Form.Item
                        label="Date"
                        name="date"
                        rules={[{ required: true, message: 'Please select a date!' }]}
                    >
                        <DatePicker
                            format="YYYY-MM-DD"
                            style={{ width: '100%' }}
                            onChange={handleDateChange}
                            disabledDate={(current) => current && current < dayjs().startOf('day')}
                        />
                    </Form.Item>

                    <Form.Item
                        label="Time"
                        name="time"
                        rules={[{ required: true, message: 'Please select a time!' }]}
                    >
                        <Select placeholder="Choose a time!">
                            {availableTimesForDate.map((time) => {
                                const timeObj = allTimes.find(t => t.value === time);
                                return timeObj ? (
                                    <Option key={timeObj.value} value={timeObj.value}>
                                        {timeObj.label}
                                    </Option>
                                ) : null;
                            })}
                        </Select>
                    </Form.Item>

                    <Form.Item
                        label="Number of Cars"
                        name="carCount"
                        rules={[{ required: true, message: 'Please input the number of cars!' }]}
                        extra="Please enter maximum of only 5 cars"
                    >
                        <InputNumber min={1} max={5} placeholder="Enter number of cars" style={{ width: '100%' }} maxLength={1} />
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

export default AddTimeSlotModal;
