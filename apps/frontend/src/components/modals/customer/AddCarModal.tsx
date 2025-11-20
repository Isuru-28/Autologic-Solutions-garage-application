import React, {useState} from 'react';
import { Button, Modal, Form, Input, InputNumber, Upload, message } from 'antd';
import { UploadOutlined } from '@ant-design/icons';
import axios from 'axios';

interface AddCarFormValues {
    make: string;
    model: string;
    manYear: number;
    licensePlate: string;
    chassisNo: string;
    engineNo: string;
    image: string;
}

interface AddCarModalProps {
    onCarAdd: () => void;
}

const AddCarModal: React.FC<AddCarModalProps> = ({onCarAdd}) => {
    const [modalOpen, setModalOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [image, setImage] = useState("");
    const [form] = Form.useForm();

    const customerToken = sessionStorage.getItem('CustomerToken');

    const onFinish = async (values: AddCarFormValues) => {
        if (!customerToken) {
            message.error('You do not have permission to add a Car.');
            return;
        }

        const carData = {
            make: values.make,
            model: values.model,
            manYear: values.manYear,
            licensePlate: values.licensePlate,
            chassisNo: values.chassisNo,
            engineNo: values.engineNo,
            image: image,
        };

        setLoading(true);

        try {
            const response = await axios.post('/sv/api/car', carData, {
                headers: {
                    Authorization: `Bearer ${customerToken}`,
                },
            });
            if (response.status === 201 || response.status === 200) {
                message.success('Car added successfully!');
                setModalOpen(false);
                onCarAdd();
            } else{
                message.error('Failed to add car. Please try again.');
            }
        } catch (error) {
                console.error(error);
                message.error('Adding car failed');
        } finally {
            setLoading(false);
        }
    }

    const handleImageChange = async (file: any) => {
        const isValidFile = (file: File) => {
            if (!file) {
                message.error("File does not exist.");
                return false;
            }
            if (file.size > 1024 * 1024) { // 1MB
                message.error("Size is too large!");
                return false;
            }
            if (file.type !== "image/jpeg" && file.type !== "image/png") {
                message.error("File format is incorrect.");
                return false;
            }
            return true;
        };

        const fileObject = file.file;

        if (!isValidFile(fileObject)) {
            return;
        }

        const formData = new FormData();
        formData.append("file", fileObject);
        formData.append("upload_preset", "ml_default");
        formData.append("cloud_name", "dswsu55n9");

        setLoading(true);

        try {
            const res = await axios.post(
                "https://api.cloudinary.com/v1_1/dswsu55n9/image/upload",
                formData,
                {
                    headers: {
                        "Content-Type": "multipart/form-data",
                    },
                }
            );

            setImage(res.data.url);
            message.success("Image uploaded successfully.");
        } catch (err) {
            console.error("Image upload failed.", err);
        } finally {
            setLoading(false);
        }
    };

    const handleOpenModal = () => {
        setModalOpen(true);
        form.resetFields();
        setImage("");
    };

    return (
        <>
            <Button type="primary" size="large" onClick={handleOpenModal}>
                Add Car
            </Button>
            <Modal
                title="Add Car"
                centered
                open={modalOpen}
                onCancel={() => setModalOpen(false)}
                footer={null}
            >
                <Form
                    form={form}
                    layout="vertical"
                    onFinish={onFinish}
                >
                    <Form.Item
                        label="License Plate Number"
                        name="licensePlate"
                        rules={[{ required: true, message: 'Please input the license plate number!' }]}
                    >
                        <Input placeholder="Enter license plate number" />
                    </Form.Item>

                    <Form.Item
                        label="Car Make"
                        name="make"
                        rules={[{ required: true, message: 'Please input the car make!' }]}
                    >
                        <Input placeholder="Enter car make" />
                    </Form.Item>

                    <Form.Item
                        label="Car Model"
                        name="model"
                        rules={[{ required: true, message: 'Please input the car model!' }]}
                    >
                        <Input placeholder="Enter car model" />
                    </Form.Item>

                    <Form.Item
                        label="Year of Manufacture"
                        name="manYear"
                        rules={[{ required: true, message: 'Please input the year of manufacture!' }]}
                    >
                        <InputNumber
                            placeholder="Enter year"
                            min={1900}
                            max={new Date().getFullYear()}
                            style={{ width: '100%' }}
                            maxLength={4}
                        />
                    </Form.Item>

                    <Form.Item
                        label="Chassis Number"
                        name="chassisNo"
                        rules={[{ required: true, message: 'Please input the chassis number!' }]}
                    >
                        <Input placeholder="Enter chassis number" />
                    </Form.Item>

                    <Form.Item
                        label="Engine Number"
                        name="engineNo"
                        rules={[{ required: true, message: 'Please input the engine number!' }]}
                    >
                        <Input placeholder="Enter engine number" />
                    </Form.Item>

                    {image && <img src={image} alt="Car" style={{ width: '25%', marginBottom: '10px' }} />}
                    <Form.Item
                        label="Upload Car Pictures"
                        name="upload"
                    >
                        <Upload
                            beforeUpload={file => {
                                handleImageChange({ file });
                                return false;
                            }}
                        >
                            <Button icon={<UploadOutlined />}>Upload</Button>
                        </Upload>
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

export default AddCarModal;
