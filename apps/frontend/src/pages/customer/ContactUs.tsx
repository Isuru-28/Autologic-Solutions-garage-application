import React, { useState } from 'react';
import { Form, Input, Button, Typography, message } from 'antd';

const { Title, Paragraph } = Typography;

const ContactUs: React.FC = () => {
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);

    const handleSubmit = (values: { name: string; email: string; message: string }) => {
        setLoading(true);
        // Handle form submission, e.g., sending values to an API endpoint
        console.log('Form data submitted:', values);
        message.success('Thank you for contacting us! We will get back to you soon.');
        form.resetFields();
        setLoading(false);
    };

    return (
        <div style={{ padding: '60px 100px', textAlign: 'center' }}>
            <Title level={1}>Contact Us</Title>
            <Paragraph style={{ fontSize: '1.1em', maxWidth: '700px', margin: '0 auto' }}>
                Have a question or need help? Reach out to us through the form below or contact us directly.
            </Paragraph>

            <section style={{ margin: '40px 0' }}>
                <Title level={2}>Contact Information</Title>
                <Paragraph style={{ fontSize: '1em', color: '#555' }}>
                    Phone: +1 (555) 123-4567<br />
                    Email: contact@yourcompany.com
                </Paragraph>
            </section>

            <section style={{ maxWidth: '600px', margin: '0 auto' }}>
                <Title level={2}>Send Us a Message</Title>
                <Form
                    form={form}
                    onFinish={handleSubmit}
                    layout="vertical"
                    style={{ textAlign: 'left' }}
                >
                    <Form.Item
                        name="name"
                        label="Your Name"
                        rules={[{ required: true, message: 'Please enter your name' }]}
                    >
                        <Input placeholder="Your Name" />
                    </Form.Item>
                    <Form.Item
                        name="email"
                        label="Your Email"
                        rules={[{ required: true, message: 'Please enter your email' }, { type: 'email', message: 'Please enter a valid email' }]}
                    >
                        <Input placeholder="Your Email" />
                    </Form.Item>
                    <Form.Item
                        name="message"
                        label="Your Message"
                        rules={[{ required: true, message: 'Please enter your message' }]}
                    >
                        <Input.TextArea placeholder="Your Message" rows={4} />
                    </Form.Item>
                    <Form.Item>
                        <Button type="primary" htmlType="submit" loading={loading}>
                            Send Message
                        </Button>
                    </Form.Item>
                </Form>
            </section>
        </div>
    );
};

export default ContactUs;
