import React, { useState } from 'react';
import { Button, Modal, Form, Input, DatePicker, TimePicker, Select } from 'antd';

const { Option } = Select;

const UpdateBookingModal: React.FC = () => {
    const [modalOpen, setModalOpen] = useState(false);

    return (
        <>
            <Button type="primary" style={{background:"green", marginRight:'5px'}} onClick={() => setModalOpen(true)}>
                Update
            </Button>
            <Modal
                title="Update Booking"
                centered
                open={modalOpen}
                onOk={() => setModalOpen(false)}
                onCancel={() => setModalOpen(false)}
                footer={null}
            >
                <Form layout="vertical" >
                    <Form.Item
                        label="Select Car"
                        name="car"
                    >
                        <Select placeholder="Choose a car">
                            <Option value="Toyota Camry">Toyota Camry</Option>
                            <Option value="Honda Accord">Honda Accord</Option>
                            <Option value="Ford Mustang">Ford Mustang</Option>
                            <Option value="Chevrolet Malibu">Chevrolet Malibu</Option>
                        </Select>
                    </Form.Item>

                    <Form.Item
                        label="Date"
                        name="date"
                    >
                        <DatePicker
                            style={{ width: '100%' }}
                            placeholder="Select booking date"
                        />
                    </Form.Item>

                    <Form.Item
                        label="Time"
                        name="time"
                    >
                        <TimePicker
                            style={{ width: '100%' }}
                            placeholder="Select booking time"
                            format="h:mm A"  // 12-hour AM/PM format
                            use12Hours
                        />
                    </Form.Item>

                    <Form.Item
                        label="Available Slots"
                        name="availableSlots"
                    >
                        <Input value={""} disabled />
                    </Form.Item>

                    <Form.Item
                        label="Description of Fault"
                        name="description"
                    >
                        <Input.TextArea rows={4} placeholder="Describe the fault" />
                    </Form.Item>

                    <Form.Item>
                        <Button type="primary" htmlType="submit" style={{ width: '100%' }}>
                            Submit
                        </Button>
                    </Form.Item>
                </Form>
            </Modal>
        </>
    );
};

export default UpdateBookingModal;
