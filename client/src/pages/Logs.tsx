import RequestLogsTable from '@/components/RequestLogsTable';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, Filter } from "lucide-react";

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
  },
  {
    id: '6',
    timestamp: new Date(Date.now() - 55000).toISOString(),
    method: 'DELETE',
    endpoint: '/api/products/123',
    service: 'Product Service',
    statusCode: 204,
    responseTime: 89,
    userAgent: 'Mozilla/5.0'
  },
  {
    id: '7',
    timestamp: new Date(Date.now() - 65000).toISOString(),
    method: 'GET',
    endpoint: '/api/orders',
    service: 'Order Service',
    statusCode: 200,
    responseTime: 156,
    userAgent: 'curl/7.68.0'
  },
  {
    id: '8',
    timestamp: new Date(Date.now() - 75000).toISOString(),
    method: 'POST',
    endpoint: '/api/users/auth',
    service: 'User Service',
    statusCode: 401,
    responseTime: 23,
    userAgent: 'PostmanRuntime/7.29.0'
  }
];

const getStatusStats = (logs: typeof mockLogs) => {
  const total = logs.length;
  const success = logs.filter(log => log.statusCode >= 200 && log.statusCode < 300).length;
  const clientError = logs.filter(log => log.statusCode >= 400 && log.statusCode < 500).length;
  const serverError = logs.filter(log => log.statusCode >= 500).length;
  
  return { total, success, clientError, serverError };
};

export default function Logs() {
  const stats = getStatusStats(mockLogs);
  
  const handleRefresh = () => {
    console.log('Refreshing logs...');
  };
  
  const handleExport = () => {
    console.log('Exporting logs...');
  };
  
  const handleFilter = () => {
    console.log('Opening filters...');
  };

  return (
    <div className="space-y-6" data-testid="page-logs">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Request Logs</h1>
          <p className="text-muted-foreground">
            Monitor and analyze API request logs across all services.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={handleFilter} data-testid="button-filter">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
          <Button variant="outline" onClick={handleExport} data-testid="button-export">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Requests</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-total-logs">{stats.total}</div>
            <p className="text-xs text-muted-foreground">in current view</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Successful</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600" data-testid="text-success-logs">{stats.success}</div>
            <p className="text-xs text-muted-foreground">2xx responses</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Client Errors</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600" data-testid="text-client-error-logs">{stats.clientError}</div>
            <p className="text-xs text-muted-foreground">4xx responses</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Server Errors</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600" data-testid="text-server-error-logs">{stats.serverError}</div>
            <p className="text-xs text-muted-foreground">5xx responses</p>
          </CardContent>
        </Card>
      </div>
      
      <RequestLogsTable logs={mockLogs} onRefresh={handleRefresh} />
    </div>
  );
}