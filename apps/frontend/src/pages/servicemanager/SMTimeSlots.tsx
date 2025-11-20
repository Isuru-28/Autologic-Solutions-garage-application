import React, {useEffect, useState} from 'react';
import {Typography, Table, message, Modal, Button} from "antd";
import AddTimeSlotModal from "../../components/modals/servicemanager/AddTimeSlotModal.tsx";
import {Content} from "antd/es/layout/layout";
import axios from "axios";
import {DeleteOutlined} from "@ant-design/icons";
import { DatePicker } from 'antd';

const {Title} = Typography;
const {confirm} = Modal;

interface TimeSlot {
    id: number;
    date: string;
    time: number;
    carCount: number;
}

const SmTimeSlots: React.FC = () => {
    const [timeSlots, setTimeSlots] = useState<TimeSlot[]>([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(5);
    const [totalTimeSlots, setTotalTimeSlots] = useState(0);
    const [loading, setLoading] = useState(false);
    const [selectedDate, setSelectedDate] = useState<string | null>(null);

    const serviceManagerToken = sessionStorage.getItem('ServiceManagerToken');

    const fetchTimeSlot = async (page: number, size: number, date: string | null) => {
        setLoading(true);
        try {
            const response = await axios.get(`/sg/api/timeslot/${page}/${size}/${date || ''}`, {
                headers: {
                    Authorization: `Bearer ${serviceManagerToken}`,
                },
                withCredentials: true,
            });
            const fetchedTimeSlots = response.data.timeSlots.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
            console.log(response.data);
            setTimeSlots(fetchedTimeSlots);
            setTotalTimeSlots(response.data.totalItems);
            setLoading(false);
            return fetchedTimeSlots;
        } catch (error) {
            console.error(error);
            message.error('Failed to fetch Timeslots.');
            setLoading(false);
        }
    };

    useEffect(() => {
        if (serviceManagerToken) {
            fetchTimeSlot(currentPage, pageSize, selectedDate);
        }
    }, [serviceManagerToken, currentPage, pageSize, selectedDate]);


    const deleteTimeslot = (id: number) => {
        confirm({
            title: 'Are you sure you want to delete this Timeslot?',
            okText: 'Yes',
            okType: 'danger',
            cancelText: 'No',
            onOk: async () => {
                try {
                    await axios.delete(`/sg/api/timeslot/${id}`, {
                        headers: {
                            Authorization: `Bearer ${serviceManagerToken}`,
                        },
                    });
                    const updatedTimeSlots = await fetchTimeSlot(currentPage, pageSize, selectedDate);

                    if (updatedTimeSlots.length === 0 && currentPage > 1) {
                            setCurrentPage(currentPage - 1);
                    }
                    message.success('Timeslot deleted successfully');
                } catch (error) {
                    console.error(error);
                    message.error('Failed to delete timeslot.');
                }
            },
        });
    };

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
            title: 'Date',
            dataIndex: 'date',
            key: 'date',
        },
        {
            title: 'Time Slot',
            dataIndex: 'time',
            key: 'time',
            render: (text: number) => timeLabels[text] || text.toString(),
        },
        {
            title: 'Number of Cars',
            dataIndex: 'carCount',
            key: 'carCount',
        },
        {
            title: 'Action',
            key: 'action',
            render: (_: any, record: TimeSlot) => (
                <Button size={"large"} style={{color:"red"}} icon={<DeleteOutlined />} onClick={() => deleteTimeslot(record.id)}></Button>
            ),
        },
    ];

    const data = timeSlots.map((timeSlot) => ({
        ...timeSlot,
        key: timeSlot.id,
    }));

    const onPaginationChange = (page: number, pageSize: number) => {
        setCurrentPage(page);
        setPageSize(pageSize);
    };

    return (
        <Content className="p-4" style={{display: 'flex', justifyContent: 'center'}}>
            <div style={{padding: '60px 100px 100px', width: '100%'}}>
                <Title level={2} style={{textAlign: 'center'}}>Time Slots</Title>
                <br/>
                <div style={{display: 'flex', justifyContent: 'center', marginBottom: '20px'}}>
                    <AddTimeSlotModal onAddTimeSlot={() => fetchTimeSlot(currentPage, pageSize, selectedDate)}/>
                </div>
                <br/>
                <div style={{display: 'flex', justifyContent: 'center'}}>
                    <DatePicker
                        style={{marginBottom: '20px', width: '30%'}}
                        onChange={(date, dateString:string) => {
                            setSelectedDate(dateString);
                            fetchTimeSlot(currentPage, pageSize, dateString);
                        }}
                        format="YYYY-MM-DD"
                    />
                </div>
                <br/>

                <Table
                    columns={columns}
                    dataSource={data}
                    pagination={{
                        current: currentPage,
                        pageSize: pageSize,
                        total: totalTimeSlots,
                        onChange: onPaginationChange,
                    }}
                    loading={loading}
                />
            </div>
        </Content>
    );
};

export default SmTimeSlots;
