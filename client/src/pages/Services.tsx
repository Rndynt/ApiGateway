import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Play, Square, RotateCcw, Settings } from "lucide-react";
import { useState } from "react";

interface Service {
  id: string;
  name: string;
  status: "running" | "stopped" | "error";
  port: number;
  endpoint: string;
  version: string;
  lastRestart: string;
}

// todo: remove mock functionality
const mockServices: Service[] = [
  {
    id: "user-service",
    name: "User Service",
    status: "running",
    port: 3001,
    endpoint: "/api/users",
    version: "v1.2.3",
    lastRestart: "2 hours ago"
  },
  {
    id: "product-service",
    name: "Product Service",
    status: "running",
    port: 3002,
    endpoint: "/api/products",
    version: "v2.1.0",
    lastRestart: "1 day ago"
  },
  {
    id: "order-service",
    name: "Order Service",
    status: "running",
    port: 3003,
    endpoint: "/api/orders",
    version: "v1.5.2",
    lastRestart: "3 hours ago"
  },
  {
    id: "payment-service",
    name: "Payment Service",
    status: "error",
    port: 3004,
    endpoint: "/api/payments",
    version: "v1.0.1",
    lastRestart: "5 minutes ago"
  }
];

const statusConfig = {
  running: { color: "bg-green-500", text: "Running", badge: "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400" },
  stopped: { color: "bg-gray-500", text: "Stopped", badge: "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400" },
  error: { color: "bg-red-500", text: "Error", badge: "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400" }
};

export default function Services() {
  const [services, setServices] = useState<Service[]>(mockServices);

  const handleAction = (serviceId: string, action: 'start' | 'stop' | 'restart') => {
    console.log(`${action} service ${serviceId}`);
    setServices(prev => prev.map(service => {
      if (service.id === serviceId) {
        let newStatus = service.status;
        if (action === 'start') newStatus = 'running';
        if (action === 'stop') newStatus = 'stopped';
        if (action === 'restart') newStatus = 'running';
        
        return {
          ...service,
          status: newStatus,
          lastRestart: action === 'restart' ? 'just now' : service.lastRestart
        };
      }
      return service;
    }));
  };

  const handleSettings = (serviceId: string) => {
    console.log(`Open settings for service ${serviceId}`);
  };

  return (
    <div className="space-y-6" data-testid="page-services">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Services Management</h1>
        <p className="text-muted-foreground">
          Manage and monitor your API services.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {services.map((service) => {
          const config = statusConfig[service.status];
          
          return (
            <Card key={service.id} className="hover-elevate" data-testid={`card-service-${service.id}`}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${config.color}`} />
                    {service.name}
                  </CardTitle>
                  <Badge className={config.badge} data-testid={`badge-status-${service.id}`}>
                    {config.text}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-xs text-muted-foreground">Port</p>
                    <p className="font-mono font-medium">{service.port}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Version</p>
                    <p className="font-mono font-medium">{service.version}</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-xs text-muted-foreground">Endpoint</p>
                    <p className="font-mono font-medium text-primary">{service.endpoint}</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-xs text-muted-foreground">Last Restart</p>
                    <p className="text-sm">{service.lastRestart}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-2 pt-2">
                  {service.status !== 'running' && (
                    <Button
                      size="sm"
                      variant="default"
                      onClick={() => handleAction(service.id, 'start')}
                      data-testid={`button-start-${service.id}`}
                    >
                      <Play className="w-3 h-3 mr-1" />
                      Start
                    </Button>
                  )}
                  
                  {service.status === 'running' && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleAction(service.id, 'stop')}
                      data-testid={`button-stop-${service.id}`}
                    >
                      <Square className="w-3 h-3 mr-1" />
                      Stop
                    </Button>
                  )}
                  
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleAction(service.id, 'restart')}
                    data-testid={`button-restart-${service.id}`}
                  >
                    <RotateCcw className="w-3 h-3 mr-1" />
                    Restart
                  </Button>
                  
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleSettings(service.id)}
                    data-testid={`button-settings-${service.id}`}
                  >
                    <Settings className="w-3 h-3" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}