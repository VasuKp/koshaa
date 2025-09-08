import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import Layout from '@/components/Layout';
import { Link } from 'react-router-dom';

const Orders = () => {
  // Mock order data
  const orders = [
    {
      id: 'ORD-2024-001',
      date: '2024-01-15',
      status: 'Delivered',
      total: '₹2,499',
      items: [
        { name: 'Elegant Blue Short Kurti', quantity: 1, price: '₹1,299' },
        { name: 'Traditional Long Kurti', quantity: 1, price: '₹1,200' }
      ]
    },
    {
      id: 'ORD-2024-002',
      date: '2024-01-10',
      status: 'Shipped',
      total: '₹1,899',
      trackingId: 'TRK789456123',
      items: [
        { name: 'Golden Farshi Salwar Suit', quantity: 1, price: '₹1,899' }
      ]
    },
    {
      id: 'ORD-2024-003',
      date: '2024-01-05',
      status: 'Processing',
      total: '₹999',
      items: [
        { name: 'Cotton Casual Kurti', quantity: 1, price: '₹999' }
      ]
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Delivered':
        return 'default';
      case 'Shipped':
        return 'secondary';
      case 'Processing':
        return 'outline';
      default:
        return 'outline';
    }
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-serif font-bold mb-2">My Orders</h1>
            <p className="text-muted-foreground">
              Track and manage your orders
            </p>
          </div>

          {orders.length === 0 ? (
            <Card>
              <CardContent className="text-center py-12">
                <p className="text-muted-foreground mb-4">
                  You haven't placed any orders yet.
                </p>
                <Button asChild>
                  <Link to="/catalog">Start Shopping</Link>
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-6">
              {orders.map((order) => (
                <Card key={order.id}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">Order {order.id}</CardTitle>
                        <p className="text-sm text-muted-foreground">
                          Placed on {new Date(order.date).toLocaleDateString('en-IN')}
                        </p>
                      </div>
                      <div className="text-right">
                        <Badge variant={getStatusColor(order.status)}>
                          {order.status}
                        </Badge>
                        <p className="text-lg font-semibold mt-1">{order.total}</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {order.items.map((item, index) => (
                        <div key={index} className="flex justify-between items-center">
                          <div>
                            <p className="font-medium">{item.name}</p>
                            <p className="text-sm text-muted-foreground">
                              Quantity: {item.quantity}
                            </p>
                          </div>
                          <p className="font-medium">{item.price}</p>
                        </div>
                      ))}
                    </div>

                    {order.trackingId && (
                      <>
                        <Separator className="my-4" />
                        <div className="flex justify-between items-center">
                          <div>
                            <p className="text-sm font-medium">Tracking ID</p>
                            <p className="text-sm text-muted-foreground font-mono">
                              {order.trackingId}
                            </p>
                          </div>
                          <Button variant="outline" size="sm">
                            Track Package
                          </Button>
                        </div>
                      </>
                    )}

                    <Separator className="my-4" />
                    
                    <div className="flex gap-3">
                      <Button variant="outline" size="sm">
                        View Details
                      </Button>
                      {order.status === 'Delivered' && (
                        <Button variant="outline" size="sm" asChild>
                          <Link to="/exchange">Request Exchange</Link>
                        </Button>
                      )}
                      <Button variant="outline" size="sm">
                        Download Invoice
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default Orders;