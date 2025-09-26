import ServiceCard from '@/components/ServiceCard';
import MetricsOverview from '@/components/MetricsOverview';
import RequestLogsTable from '@/components/RequestLogsTable';

// todo: remove mock functionality
const mockServices = [
  {
    name: "User Service",
    status: "healthy" as const,
    responseTime: 45,
    uptime: 99.9,
    endpoint: "/api/users",
    requests24h: 15420
  },
  {
    name: "Product Service",
    status: "warning" as const,
    responseTime: 180,
    uptime: 98.5,
    endpoint: "/api/products",
    requests24h: 8930
  },
  {
    name: "Order Service",
    status: "healthy" as const,
    responseTime: 62,
    uptime: 99.8,
    endpoint: "/api/orders",
    requests24h: 5670
  },
  {
    name: "Payment Service",
    status: "error" as const,
    responseTime: 0,
    uptime: 85.2,
    endpoint: "/api/payments",
    requests24h: 0
  }
];

const mockMetricsData = {
  totalRequests: 47293,
  totalRequestsChange: 12.5,
  averageResponseTime: 89,
  responseTimeChange: -5.2,
  successRate: 98.7,
  successRateChange: 0.3,
  activeServices: 4,
  chartData: [
    { name: 'User Service', requests: 15420 },
    { name: 'Product Service', requests: 8930 },
    { name: 'Order Service', requests: 5670 },
    { name: 'Payment Service', requests: 3240 }
  ]
};

const mockRecentLogs = [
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
  }
];

export default function Dashboard() {
  const handleRefreshLogs = () => {
    console.log('Refreshing dashboard logs...');
  };

  return (
    <div className="space-y-6" data-testid="page-dashboard">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">API Gateway Dashboard</h1>
        <p className="text-muted-foreground">
          Monitor your services, track requests, and manage your API infrastructure.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {mockServices.map((service) => (
          <ServiceCard key={service.name} {...service} />
        ))}
      </div>
      
      <MetricsOverview data={mockMetricsData} />
      
      <div>
        <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>
        <RequestLogsTable logs={mockRecentLogs} onRefresh={handleRefreshLogs} />
      </div>
    </div>
  );
}