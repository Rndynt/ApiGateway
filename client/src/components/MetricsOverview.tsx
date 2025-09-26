import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, TrendingDown, Activity, Shield } from "lucide-react";

interface MetricsData {
  totalRequests: number;
  totalRequestsChange: number;
  averageResponseTime: number;
  responseTimeChange: number;
  successRate: number;
  successRateChange: number;
  activeServices: number;
  chartData: { name: string; requests: number; }[];
}

interface MetricsOverviewProps {
  data: MetricsData;
}

function MetricCard({ 
  title, 
  value, 
  change, 
  icon: Icon, 
  testId 
}: { 
  title: string; 
  value: string; 
  change: number; 
  icon: any; 
  testId: string; 
}) {
  const isPositive = change > 0;
  const TrendIcon = isPositive ? TrendingUp : TrendingDown;
  
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold" data-testid={testId}>{value}</div>
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <TrendIcon className={`h-3 w-3 ${isPositive ? 'text-green-500' : 'text-red-500'}`} />
          <span className={isPositive ? 'text-green-500' : 'text-red-500'}>
            {isPositive ? '+' : ''}{change}%
          </span>
          <span>from last hour</span>
        </div>
      </CardContent>
    </Card>
  );
}

export default function MetricsOverview({ data }: MetricsOverviewProps) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Total Requests"
          value={data.totalRequests.toLocaleString()}
          change={data.totalRequestsChange}
          icon={Activity}
          testId="text-total-requests"
        />
        <MetricCard
          title="Avg Response Time"
          value={`${data.averageResponseTime}ms`}
          change={data.responseTimeChange}
          icon={TrendingUp}
          testId="text-avg-response-time"
        />
        <MetricCard
          title="Success Rate"
          value={`${data.successRate}%`}
          change={data.successRateChange}
          icon={Shield}
          testId="text-success-rate"
        />
        <MetricCard
          title="Active Services"
          value={data.activeServices.toString()}
          change={0}
          icon={Activity}
          testId="text-active-services"
        />
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Request Volume by Service</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="requests" fill="hsl(var(--primary))" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}