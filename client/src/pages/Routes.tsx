import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Plus, Edit, Trash2, Search } from "lucide-react";
import { useState } from "react";

interface Route {
  id: string;
  path: string;
  method: string;
  targetService: string;
  targetPath: string;
  enabled: boolean;
  rateLimit?: number;
}

// todo: remove mock functionality
const mockRoutes: Route[] = [
  {
    id: "1",
    path: "/api/users/*",
    method: "*",
    targetService: "User Service",
    targetPath: "http://localhost:3001/api/users/*",
    enabled: true,
    rateLimit: 1000
  },
  {
    id: "2",
    path: "/api/products/*",
    method: "*",
    targetService: "Product Service",
    targetPath: "http://localhost:3002/api/products/*",
    enabled: true,
    rateLimit: 500
  },
  {
    id: "3",
    path: "/api/orders/*",
    method: "*",
    targetService: "Order Service",
    targetPath: "http://localhost:3003/api/orders/*",
    enabled: true,
    rateLimit: 200
  },
  {
    id: "4",
    path: "/api/payments/*",
    method: "*",
    targetService: "Payment Service",
    targetPath: "http://localhost:3004/api/payments/*",
    enabled: false,
    rateLimit: 100
  }
];

export default function Routes() {
  const [routes, setRoutes] = useState<Route[]>(mockRoutes);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredRoutes = routes.filter(route => 
    route.path.toLowerCase().includes(searchTerm.toLowerCase()) ||
    route.targetService.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleToggleRoute = (routeId: string) => {
    console.log(`Toggle route ${routeId}`);
    setRoutes(prev => prev.map(route => 
      route.id === routeId ? { ...route, enabled: !route.enabled } : route
    ));
  };

  const handleAddRoute = () => {
    console.log('Add new route');
  };

  const handleEditRoute = (routeId: string) => {
    console.log(`Edit route ${routeId}`);
  };

  const handleDeleteRoute = (routeId: string) => {
    console.log(`Delete route ${routeId}`);
    setRoutes(prev => prev.filter(route => route.id !== routeId));
  };

  return (
    <div className="space-y-6" data-testid="page-routes">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Routes Configuration</h1>
          <p className="text-muted-foreground">
            Configure API routing and load balancing rules.
          </p>
        </div>
        <Button onClick={handleAddRoute} data-testid="button-add-route">
          <Plus className="w-4 h-4 mr-2" />
          Add Route
        </Button>
      </div>
      
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Active Routes</CardTitle>
            <div className="relative">
              <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search routes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8 w-64"
                data-testid="input-search-routes"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredRoutes.map((route) => (
              <Card key={route.id} className="hover-elevate" data-testid={`card-route-${route.id}`}>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div className="space-y-2 flex-1">
                      <div className="flex items-center gap-4">
                        <Badge 
                          variant="outline" 
                          className="font-mono text-xs"
                          data-testid={`badge-method-${route.id}`}
                        >
                          {route.method}
                        </Badge>
                        <span className="font-mono text-sm" data-testid={`text-path-${route.id}`}>
                          {route.path}
                        </span>
                        <Badge 
                          className={route.enabled 
                            ? "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400" 
                            : "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400"
                          }
                          data-testid={`badge-status-${route.id}`}
                        >
                          {route.enabled ? 'Enabled' : 'Disabled'}
                        </Badge>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        <span>Target: </span>
                        <span className="font-mono" data-testid={`text-target-${route.id}`}>
                          {route.targetPath}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span>Service: {route.targetService}</span>
                        {route.rateLimit && (
                          <span>Rate Limit: {route.rateLimit}/min</span>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <Button
                        size="sm"
                        variant={route.enabled ? "outline" : "default"}
                        onClick={() => handleToggleRoute(route.id)}
                        data-testid={`button-toggle-${route.id}`}
                      >
                        {route.enabled ? 'Disable' : 'Enable'}
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleEditRoute(route.id)}
                        data-testid={`button-edit-${route.id}`}
                      >
                        <Edit className="w-3 h-3" />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleDeleteRoute(route.id)}
                        data-testid={`button-delete-${route.id}`}
                      >
                        <Trash2 className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          {filteredRoutes.length === 0 && (
            <div className="text-center py-8 text-muted-foreground" data-testid="text-no-routes">
              No routes found
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}