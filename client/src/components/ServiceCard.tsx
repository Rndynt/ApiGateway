import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Activity, CheckCircle, AlertCircle, XCircle } from "lucide-react";

interface ServiceCardProps {
  name: string;
  status: "healthy" | "warning" | "error";
  responseTime: number;
  uptime: number;
  endpoint: string;
  requests24h: number;
}

const statusConfig = {
  healthy: {
    color: "bg-green-500",
    icon: CheckCircle,
    text: "Healthy",
    badge: "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400"
  },
  warning: {
    color: "bg-yellow-500",
    icon: AlertCircle,
    text: "Warning",
    badge: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400"
  },
  error: {
    color: "bg-red-500",
    icon: XCircle,
    text: "Error",
    badge: "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400"
  }
};

export default function ServiceCard({ name, status, responseTime, uptime, endpoint, requests24h }: ServiceCardProps) {
  const config = statusConfig[status];
  const StatusIcon = config.icon;

  return (
    <Card className="hover-elevate" data-testid={`card-service-${name.toLowerCase().replace(' ', '-')}`}>
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{name}</CardTitle>
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${config.color}`} data-testid={`status-${name.toLowerCase()}`} />
          <Badge className={config.badge} data-testid={`badge-status-${name.toLowerCase()}`}>
            {config.text}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Activity className="w-3 h-3" />
            <span className="font-mono">{endpoint}</span>
          </div>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-xs text-muted-foreground">Response Time</p>
              <p className="font-mono font-medium" data-testid={`text-response-time-${name.toLowerCase()}`}>
                {responseTime}ms
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Uptime</p>
              <p className="font-medium" data-testid={`text-uptime-${name.toLowerCase()}`}>
                {uptime}%
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">24h Requests</p>
              <p className="font-medium" data-testid={`text-requests-${name.toLowerCase()}`}>
                {requests24h.toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}