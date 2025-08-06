import React, { useEffect } from 'react';
import { Layout, Menu, Card, Button, Space, Typography, Avatar, message } from 'antd';
import {
  UserOutlined,
  IdcardOutlined,
  BookOutlined,
  TrophyOutlined,
  CheckCircleOutlined,
  LogoutOutlined,
  ProfileOutlined
} from '@ant-design/icons';
import Link from 'next/link';
import 'antd/dist/reset.css'; // Import Ant Design styles

const { Header, Content, Footer } = Layout;
const { Title, Text } = Typography;

export default function Dashboard() {
  // Simulate student data
  const student = {
    fullName: 'John Doe',
    studentId: '20230012345',
    currentSemester: 'Fall 2024',
    gpa: '3.85',
    activeStatus: 'Active',
    // Corrected avatarUrl: now a plain URL
    avatarUrl: '[https://placehold.co/100x100/007bff/ffffff?text=JD](https://placehold.co/100x100/007bff/ffffff?text=JD)' // Placeholder image
  };

  useEffect(() => {
    // Show a welcome notification when the page loads
    message.success(`Welcome back, ${student.fullName}!`);
  }, []);

  return (
    <Layout style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Header with a simple navigation bar */}
      <Header style={{ backgroundColor: '#001529', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ color: 'white', fontSize: '24px', fontWeight: 'bold' }}>
          Student Dashboard
        </div>
        <Menu theme="dark" mode="horizontal" defaultSelectedKeys={['2']} style={{ flex: 1, minWidth: 0, justifyContent: 'flex-end' }}>
          <Menu.Item key="1">
            <Link href="/">Home</Link>
          </Menu.Item>
          <Menu.Item key="2">
            <Link href="/dashboard">Dashboard</Link>
          </Menu.Item>
        </Menu>
      </Header>

      {/* Main content area */}
      <Content style={{ padding: '50px', flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'flex-start', backgroundColor: '#f0f2f5' }}>
        <Card
          title={
            <Space align="center">
              <Avatar size={64} src={student.avatarUrl} icon={<UserOutlined />} />
              <Title level={3} style={{ margin: 0 }}>Student Overview</Title>
            </Space>
          }
          style={{ width: '100%', maxWidth: '700px', borderRadius: '10px', boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)' }}
          headStyle={{ borderBottom: '1px solid #f0f0f0', padding: '20px 24px', backgroundColor: '#fff' }}
          bodyStyle={{ padding: '24px' }}
        >
          <Space direction="vertical" size="middle" style={{ width: '100%' }}>
            <Text strong><UserOutlined /> Full Name: </Text><Text>{student.fullName}</Text>
            <Text strong><IdcardOutlined /> Student ID: </Text><Text>{student.studentId}</Text>
            <Text strong><BookOutlined /> Current Semester: </Text><Text>{student.currentSemester}</Text>
            <Text strong><TrophyOutlined /> GPA: </Text><Text>{student.gpa}</Text>
            <Text strong><CheckCircleOutlined /> Active Status: </Text><Text>{student.activeStatus}</Text>
          </Space>

          {/* Action buttons */}
          <Space size="middle" style={{ marginTop: '30px', width: '100%', justifyContent: 'flex-end' }}>
            <Button type="primary" icon={<ProfileOutlined />}>View Profile</Button>
            <Button type="default" icon={<LogoutOutlined />}>Log Out</Button>
          </Space>
        </Card>
      </Content>

      {/* Footer */}
      <Footer style={{ textAlign: 'center', backgroundColor: '#001529', color: 'white' }}>
        Student Dashboard ©2025 Created by Gemini
      </Footer>
    </Layout>
  );
}
