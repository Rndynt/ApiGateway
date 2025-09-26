import MetricsOverview from '../MetricsOverview';

// todo: remove mock functionality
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

export default function MetricsOverviewExample() {
  return <MetricsOverview data={mockMetricsData} />;
}