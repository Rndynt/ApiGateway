import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, RefreshCw } from "lucide-react";
import { useState } from "react";

interface RequestLog {
  id: string;
  timestamp: string;
  method: string;
  endpoint: string;
  service: string;
  statusCode: number;
  responseTime: number;
  userAgent: string;
}

interface RequestLogsTableProps {
  logs: RequestLog[];
  onRefresh?: () => void;
}

const getStatusColor = (statusCode: number) => {
  if (statusCode >= 200 && statusCode < 300) {
    return "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400";
  } else if (statusCode >= 400 && statusCode < 500) {
    return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400";
  } else if (statusCode >= 500) {
    return "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400";
  }
  return "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400";
};

export default function RequestLogsTable({ logs, onRefresh }: RequestLogsTableProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [isRefreshing, setIsRefreshing] = useState(false);

  const filteredLogs = logs.filter(log => 
    log.endpoint.toLowerCase().includes(searchTerm.toLowerCase()) ||
    log.service.toLowerCase().includes(searchTerm.toLowerCase()) ||
    log.method.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleRefresh = async () => {
    console.log('Refreshing request logs...');
    setIsRefreshing(true);
    if (onRefresh) {
      await onRefresh();
    }
    setTimeout(() => setIsRefreshing(false), 1000);
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-row items-center justify-between gap-4">
          <CardTitle>Request Logs</CardTitle>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search logs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8 w-64"
                data-testid="input-search-logs"
              />
            </div>
            <Button
              size="sm"
              variant="outline"
              onClick={handleRefresh}
              disabled={isRefreshing}
              data-testid="button-refresh-logs"
            >
              <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2 font-medium text-muted-foreground">Time</th>
                <th className="text-left py-2 font-medium text-muted-foreground">Method</th>
                <th className="text-left py-2 font-medium text-muted-foreground">Endpoint</th>
                <th className="text-left py-2 font-medium text-muted-foreground">Service</th>
                <th className="text-left py-2 font-medium text-muted-foreground">Status</th>
                <th className="text-left py-2 font-medium text-muted-foreground">Response Time</th>
              </tr>
            </thead>
            <tbody>
              {filteredLogs.map((log) => (
                <tr 
                  key={log.id} 
                  className="border-b border-border hover-elevate"
                  data-testid={`row-log-${log.id}`}
                >
                  <td className="py-2 font-mono text-xs" data-testid={`text-timestamp-${log.id}`}>
                    {new Date(log.timestamp).toLocaleTimeString()}
                  </td>
                  <td className="py-2">
                    <Badge variant="outline" className="font-mono text-xs">
                      {log.method}
                    </Badge>
                  </td>
                  <td className="py-2 font-mono text-xs" data-testid={`text-endpoint-${log.id}`}>
                    {log.endpoint}
                  </td>
                  <td className="py-2" data-testid={`text-service-${log.id}`}>
                    {log.service}
                  </td>
                  <td className="py-2">
                    <Badge className={getStatusColor(log.statusCode)} data-testid={`badge-status-${log.id}`}>
                      {log.statusCode}
                    </Badge>
                  </td>
                  <td className="py-2 font-mono text-xs" data-testid={`text-response-time-${log.id}`}>
                    {log.responseTime}ms
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredLogs.length === 0 && (
            <div className="text-center py-8 text-muted-foreground" data-testid="text-no-logs">
              No logs found
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}