import ServiceCard from '../ServiceCard';

export default function ServiceCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <ServiceCard
        name="User Service"
        status="healthy"
        responseTime={45}
        uptime={99.9}
        endpoint="/api/users"
        requests24h={15420}
      />
      <ServiceCard
        name="Product Service"
        status="warning"
        responseTime={180}
        uptime={98.5}
        endpoint="/api/products"
        requests24h={8930}
      />
      <ServiceCard
        name="Order Service"
        status="healthy"
        responseTime={62}
        uptime={99.8}
        endpoint="/api/orders"
        requests24h={5670}
      />
      <ServiceCard
        name="Payment Service"
        status="error"
        responseTime={0}
        uptime={85.2}
        endpoint="/api/payments"
        requests24h={0}
      />
    </div>
  );
}