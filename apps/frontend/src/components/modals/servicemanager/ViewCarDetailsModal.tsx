import React, { useState, useEffect } from 'react';
import { Button, Modal, Descriptions, Image, Spin, message } from 'antd';
import {InfoCircleOutlined} from "@ant-design/icons";
import axios from 'axios';

interface Car {
    make: string;
    model: string;
    manYear: number;
    licensePlate: string;
    chassisNo: string;
    engineNo: string;
    image: string;
}

interface ViewCarDetailsModalProps {
    carId: number;
}

const ViewCarDetailsModal: React.FC<ViewCarDetailsModalProps> = ({ carId }) => {
    const [car, setCar] = useState<Car | null>(null);
    const [modalOpen, setModalOpen] = useState(false);
    const [loading, setLoading] = useState(false);

    const serviceManagerToken = sessionStorage.getItem('ServiceManagerToken');

    const fetchCarDetails = async () => {
        setLoading(true);
        try {
            const response = await axios.get(`/sv/api/car/${carId}`, {
                headers: {
                    Authorization: `Bearer ${serviceManagerToken}`,
                },
            });
            setCar(response.data.car);
        } catch (error) {
            console.error(error);
            message.error('Failed to fetch car details.');
        } finally {
            setLoading(false);
        }
    };

    const handleOpenModal = () => {
        setModalOpen(true);
        fetchCarDetails();
    };

    return (
        <>
            <Button size={"large"} style={{color:"blue"}} icon={<InfoCircleOutlined />} onClick={handleOpenModal}>
            </Button>
            <Modal
                title="Car Details"
                centered
                open={modalOpen}
                onCancel={() => setModalOpen(false)}
                footer={null}
                confirmLoading={loading}
            >
                {loading ? (
                    <Spin tip="Loading car details..." />
                ) : car ? (
                    <Descriptions bordered column={1} size="middle">
                        <Descriptions.Item label="Make">{car.make}</Descriptions.Item>
                        <Descriptions.Item label="Model">{car.model}</Descriptions.Item>
                        <Descriptions.Item label="Manufacture Year">{car.manYear}</Descriptions.Item>
                        <Descriptions.Item label="License Plate">{car.licensePlate}</Descriptions.Item>
                        <Descriptions.Item label="Chassis Number">{car.chassisNo}</Descriptions.Item>
                        <Descriptions.Item label="Engine Number">{car.engineNo}</Descriptions.Item>
                        <Descriptions.Item label="Image">
                            <Image src={car.image} alt="Car" width={200} />
                        </Descriptions.Item>
                    </Descriptions>
                ) : (
                    <p>No car details available</p>
                )}
            </Modal>
        </>
    );
};

export default ViewCarDetailsModal;
