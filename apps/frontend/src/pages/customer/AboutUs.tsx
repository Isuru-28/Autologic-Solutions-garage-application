import React from 'react';
import { Typography, Card, Row, Col } from 'antd';

const { Title, Paragraph } = Typography;

const AboutUs: React.FC = () => {
    return (
        <div style={{ padding: '60px 100px', textAlign: 'center' }}>
            <Title level={1}>About Us</Title>
            <Paragraph style={{ maxWidth: '800px', margin: '0 auto', fontSize: '1.1em', lineHeight: '1.6em' }}>
                Welcome to Wheels Doc! We are dedicated to providing top-quality products and services to meet our clients' needs.
                With years of experience and a passion for innovation, we are proud to be a trusted name in our industry.
            </Paragraph>

            <section style={{ margin: '50px 0' }}>
                <Title level={2}>Our Mission</Title>
                <Paragraph style={{ maxWidth: '700px', margin: '0 auto', fontSize: '1em', lineHeight: '1.6em' }}>
                    Our mission is to deliver value and exceed expectations by continuously improving our products, services,
                    and processes. We believe in sustainable practices, innovation, and putting our customers at the heart of everything we do.
                </Paragraph>
            </section>

            <section style={{ margin: '50px 0' }}>
                <Title level={2}>Our Team</Title>
                <Row gutter={[30, 30]} justify="center">
                    <Col xs={24} sm={12} md={8} lg={6}>
                        <TeamMember
                            name="John Doe"
                            role="CEO"
                            image="https://via.placeholder.com/150"
                            bio="John is a visionary leader with 15 years of experience in the industry."
                        />
                    </Col>
                    <Col xs={24} sm={12} md={8} lg={6}>
                        <TeamMember
                            name="Jane Smith"
                            role="CTO"
                            image="https://via.placeholder.com/150"
                            bio="Jane leads our tech team, specializing in innovative solutions."
                        />
                    </Col>
                    <Col xs={24} sm={12} md={8} lg={6}>
                        <TeamMember
                            name="Michael Brown"
                            role="COO"
                            image="https://via.placeholder.com/150"
                            bio="Michael ensures our operations run smoothly and efficiently."
                        />
                    </Col>
                </Row>
            </section>
        </div>
    );
};

const TeamMember: React.FC<{ name: string, role: string, image: string, bio: string }> = ({ name, role, image, bio }) => (
    <Card
        hoverable
        cover={<img alt={`${name}'s profile`} src={image} style={{ borderRadius: '50%', width: '150px', margin: '20px auto 0' }} />}
        style={{ width: 240, textAlign: 'center', margin: '0 auto' }}
    >
        <Title level={4}>{name}</Title>
        <Paragraph style={{ fontWeight: 'bold', color: '#555' }}>{role}</Paragraph>
        <Paragraph style={{ fontSize: '0.9em', color: '#777' }}>{bio}</Paragraph>
    </Card>
);

export default AboutUs;
