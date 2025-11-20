import React, {useEffect, useState} from 'react';
import {Card, Row, Col, Typography, Button, Pagination, message, Modal} from "antd";
import AddCarModal from "../../components/modals/customer/AddCarModal.tsx";
import UpdateCarModal from "../../components/modals/customer/UpdateCarModal.tsx";
import axios from "axios";
import {DeleteOutlined} from "@ant-design/icons";

const {Title} = Typography;
const {confirm} = Modal;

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

const Cars: React.FC = () => {
    const [car, setCar] = useState<Car[]>([]);
    const [loading, setLoading] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const pageSize = 4;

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

    const startIndex = (currentPage - 1) * pageSize;
    const paginatedCars = car.slice(startIndex, startIndex + pageSize);

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
    };

    const deleteCar = (id: number) => {
        confirm({
            title: 'Are you sure you want to delete this car?',
            okText: 'Yes',
            okType: 'danger',
            cancelText: 'No',
            onOk: async () => {
                try {
                    await axios.delete(`/sv/api/car/${id}`, {
                        headers: {
                            Authorization: `Bearer ${customerToken}`,
                        },
                    });
                    fetchCars();
                    message.success('Car deleted successfully');
                } catch (error) {
                    console.error(error);
                    message.error('Failed to delete car.');
                }
            },
            onCancel() {
                console.log('Cancel');
            },
        });
    };


    return (
        <div style={{padding: '60px 100px 100px'}}>
            <Title level={2} style={{textAlign: 'center'}}>My Cars</Title>
            <br/>
            <div style={{display: 'flex', justifyContent: 'center', marginBottom: '20px'}}>
                <AddCarModal onCarAdd={fetchCars}/>
            </div>
            <br/>
            <Row gutter={[16, 16]} justify="center">
                {loading ? (
                    <p>Loading cars...</p>
                ) : (
                    paginatedCars.map(car => (
                        <Col xs={24} sm={12} md={8} lg={6} key={car.id}>
                            <Card
                                hoverable
                                cover={
                                    <img
                                        alt={`${car.make} ${car.model}`}
                                        src={car.image || "https://via.placeholder.com/150"}
                                        style={{height: 200, objectFit: 'cover'}}
                                    />
                                }
                                style={{width: '90%', marginBottom: 20}}
                            >
                                <Card.Meta title={`${car.make} ${car.model}`}/>
                                <div style={{marginTop: 10}}>
                                    <p><strong>License Plate:</strong> {car.licensePlate}</p>
                                    <p><strong>Car Make:</strong> {car.make}</p>
                                    <p><strong>Car Model:</strong> {car.model}</p>
                                    <p><strong>Year of Manufacture:</strong> {car.manYear}</p>
                                    <p><strong>Chassis Number:</strong> {car.chassisNo}</p>
                                    <p><strong>Engine Number:</strong> {car.engineNo}</p>
                                </div>
                                <div style={{display: 'flex', justifyContent: 'flex-end', marginTop: '10px'}}>
                                    <UpdateCarModal carId={car.id} onCarUpdate={fetchCars}/>
                                    <Button size={"large"} style={{color:"red"}} icon={<DeleteOutlined />} onClick={() => deleteCar(car.id)} ></Button>
                                </div>
                            </Card>
                        </Col>
                    ))
                )}
            </Row>
            <div style={{display: 'flex', justifyContent: 'center', marginTop: '20px'}}>
                <Pagination
                    current={currentPage}
                    pageSize={pageSize}
                    total={car.length}
                    onChange={handlePageChange}
                />
            </div>
        </div>
    );
};

export default Cars;
