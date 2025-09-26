import RequestLogsTable from '../RequestLogsTable';

// todo: remove mock functionality
const mockLogs = [
  {
    id: '1',
    timestamp: new Date(Date.now() - 5000).toISOString(),
    method: 'GET',
    endpoint: '/api/users/123',
    service: 'User Service',
    statusCode: 200,
    responseTime: 45,
    userAgent: 'Mozilla/5.0'
  },
  {
    id: '2',
    timestamp: new Date(Date.now() - 15000).toISOString(),
    method: 'POST',
    endpoint: '/api/products',
    service: 'Product Service',
    statusCode: 201,
    responseTime: 120,
    userAgent: 'curl/7.68.0'
  },
  {
    id: '3',
    timestamp: new Date(Date.now() - 25000).toISOString(),
    method: 'GET',
    endpoint: '/api/orders/456',
    service: 'Order Service',
    statusCode: 404,
    responseTime: 32,
    userAgent: 'PostmanRuntime/7.29.0'
  },
  {
    id: '4',
    timestamp: new Date(Date.now() - 35000).toISOString(),
    method: 'POST',
    endpoint: '/api/payments/process',
    service: 'Payment Service',
    statusCode: 500,
    responseTime: 0,
    userAgent: 'axios/0.24.0'
  },
  {
    id: '5',
    timestamp: new Date(Date.now() - 45000).toISOString(),
    method: 'PUT',
    endpoint: '/api/users/789/profile',
    service: 'User Service',
    statusCode: 200,
    responseTime: 67,
    userAgent: 'fetch/1.0'
  }
];

export default function RequestLogsTableExample() {
  const handleRefresh = () => {
    console.log('Refresh triggered from example');
  };

  return (
    <RequestLogsTable 
      logs={mockLogs} 
      onRefresh={handleRefresh}
    />
  );
}