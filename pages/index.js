import Link from 'next/link';
import { Button, Layout, Space, Typography, Menu } from 'antd';
import 'antd/dist/reset.css'; // Import Ant Design styles

const { Header, Content, Footer } = Layout;
const { Title, Paragraph } = Typography;

export default function Home() {
  return (
    <Layout style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header style={{ backgroundColor: '#001529', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ color: 'white', fontSize: '24px', fontWeight: 'bold' }}>
          My App
        </div>
        <Menu theme="dark" mode="horizontal" defaultSelectedKeys={['1']} style={{ flex: 1, minWidth: 0, justifyContent: 'flex-end' }}>
          <Menu.Item key="1">
            <Link href="/">Home</Link>
          </Menu.Item>
          {/* This link navigates to the dashboard page */}
          <Menu.Item key="2">
            <Link href="/dashboard">Dashboard</Link>
          </Menu.Item>
        </Menu>
      </Header>
      <Content style={{ padding: '50px', flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
        <div style={{ maxWidth: '800px', width: '100%' }}>
          <Title level={2}>Welcome to the Homepage!</Title>
          <Paragraph>
            Click the button below or use the navigation bar to access your student dashboard.
          </Paragraph>
          <Space size="large" style={{ marginTop: '20px' }}>
            <Link href="/dashboard">
              <Button type="primary" size="large">Go to Dashboard</Button>
            </Link>
          </Space>
        </div>
      </Content>
      <Footer style={{ textAlign: 'center', backgroundColor: '#f0f2f5' }}>
        Student App ©2025 Created by Gemini
      </Footer>
    </Layout>
  );
}
