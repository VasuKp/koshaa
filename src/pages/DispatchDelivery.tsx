import Layout from '@/components/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Truck, Package, MapPin, Clock } from 'lucide-react';

const DispatchDelivery = () => {
  const deliveryOptions = [
    {
      icon: Truck,
      title: 'Standard Delivery',
      time: '3-7 Business Days',
      cost: 'Free above ₹500, ₹50 below',
      description: 'Our standard delivery option available across India'
    },
    {
      icon: Package,
      title: 'Express Delivery',
      time: '1-3 Business Days',
      cost: '₹150',
      description: 'Faster delivery available in metro cities'
    },
    {
      icon: MapPin,
      title: 'Cash on Delivery',
      time: '3-7 Business Days',
      cost: '₹30 COD charges',
      description: 'Pay when you receive your order'
    }
  ];

  return (
    <Layout>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-serif font-bold text-center mb-8">Dispatch & Delivery</h1>
          
          <div className="space-y-8">
            {/* Delivery Options */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {deliveryOptions.map((option, index) => (
                <Card key={index} className="text-center">
                  <CardHeader>
                    <div className="mx-auto bg-primary/10 p-4 rounded-full w-16 h-16 flex items-center justify-center mb-4">
                      <option.icon className="h-8 w-8 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{option.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="text-sm font-medium text-primary">{option.time}</div>
                      <div className="text-sm text-muted-foreground">{option.cost}</div>
                      <p className="text-sm">{option.description}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Clock className="h-5 w-5 mr-2" />
                  Order Processing Time
                </CardTitle>
              </CardHeader>
              <CardContent className="prose prose-sm max-w-none">
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>In-Stock Items:</strong> Orders placed before 2:00 PM IST are dispatched the same day</li>
                  <li><strong>Pre-Order Items:</strong> Dispatched as per the expected availability date</li>
                  <li><strong>Custom/Personalized Items:</strong> 5-7 business days for processing before dispatch</li>
                  <li><strong>Weekend Orders:</strong> Orders placed on weekends are processed on the next business day</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Delivery Coverage</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-sm max-w-none">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4>Metro Cities (Express Available)</h4>
                    <ul className="list-disc pl-6 space-y-1 text-sm">
                      <li>Mumbai, Delhi, Bangalore</li>
                      <li>Chennai, Kolkata, Hyderabad</li>
                      <li>Pune, Ahmedabad, Jaipur</li>
                      <li>Lucknow, Kanpur, Nagpur</li>
                    </ul>
                  </div>
                  <div>
                    <h4>Pan-India Coverage</h4>
                    <ul className="list-disc pl-6 space-y-1 text-sm">
                      <li>All state capitals</li>
                      <li>Tier 2 & Tier 3 cities</li>
                      <li>Rural areas (where serviceable)</li>
                      <li>Pin code verification at checkout</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Cash on Delivery (COD)</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-sm max-w-none">
                <div className="bg-muted/50 p-4 rounded-lg mb-4">
                  <p className="font-medium text-primary mb-2">COD Available with Conditions:</p>
                  <ul className="list-disc pl-6 space-y-1 text-sm">
                    <li>Minimum order value: ₹500</li>
                    <li>COD charges: ₹30 per order</li>
                    <li>Available in 200+ cities across India</li>
                    <li>Payment accepted in cash only</li>
                  </ul>
                </div>
                <p><strong>Note:</strong> COD orders may take additional time for verification before dispatch.</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Shipping Charges</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-sm max-w-none">
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse border border-border">
                    <thead>
                      <tr className="bg-muted/50">
                        <th className="border border-border p-3 text-left">Order Value</th>
                        <th className="border border-border p-3 text-left">Standard Delivery</th>
                        <th className="border border-border p-3 text-left">Express Delivery</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="border border-border p-3">Above ₹500</td>
                        <td className="border border-border p-3">FREE</td>
                        <td className="border border-border p-3">₹150</td>
                      </tr>
                      <tr className="bg-muted/30">
                        <td className="border border-border p-3">Below ₹500</td>
                        <td className="border border-border p-3">₹50</td>
                        <td className="border border-border p-3">₹200</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Order Tracking</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-sm max-w-none">
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Order Confirmation:</strong> Immediate email/SMS confirmation with order details</li>
                  <li><strong>Dispatch Notification:</strong> SMS/Email with tracking number once order is shipped</li>
                  <li><strong>Real-time Tracking:</strong> Track your order anytime through our website or delivery partner's app</li>
                  <li><strong>Delivery Updates:</strong> SMS notifications for out-for-delivery and delivered status</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Delivery Instructions</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-sm max-w-none">
                <ul className="list-disc pl-6 space-y-2">
                  <li>Please ensure someone is available at the delivery address during business hours</li>
                  <li>Valid ID proof may be required for COD orders</li>
                  <li>Inspect your package before accepting delivery</li>
                  <li>Report any damage or missing items immediately to customer care</li>
                  <li>Delivery attempts are made 2-3 times before returning to origin</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>International Shipping</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-sm max-w-none">
                <div className="bg-muted/50 p-4 rounded-lg">
                  <p className="text-center font-medium">Currently, we only deliver within India.</p>
                  <p className="text-center text-sm text-muted-foreground mt-2">
                    International shipping coming soon. Stay tuned for updates!
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Contact Delivery Support</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-sm max-w-none">
                <p>For delivery-related queries or issues:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Customer Care:</strong> +91 98765 43210</li>
                  <li><strong>Email:</strong> delivery@gultarang.com</li>
                  <li><strong>WhatsApp:</strong> +91 87654 32109</li>
                  <li><strong>Hours:</strong> Monday to Saturday, 9:00 AM - 9:00 PM</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default DispatchDelivery;