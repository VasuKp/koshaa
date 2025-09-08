import { ArrowRightLeft, Clock, Shield, Truck } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import Layout from '@/components/Layout';

const Exchange = () => {
  const exchangeSteps = [
    {
      step: 1,
      title: 'Initiate Exchange',
      description: 'Log into your account and select the item you want to exchange from your order history.',
      icon: ArrowRightLeft
    },
    {
      step: 2,
      title: 'Choose Reason',
      description: 'Select the reason for exchange - size, color preference, or quality issue.',
      icon: Clock
    },
    {
      step: 3,
      title: 'Schedule Pickup',
      description: 'Our delivery partner will pick up the item from your address at your convenience.',
      icon: Truck
    },
    {
      step: 4,
      title: 'Quality Check',
      description: 'Once we receive your item, our team will inspect it and process your exchange.',
      icon: Shield
    }
  ];

  const exchangeReasons = [
    'Wrong size ordered',
    'Color different from expectations',
    'Style preference change',
    'Defect or quality issue',
    'Damage during shipping'
  ];

  return (
    <Layout>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-serif font-bold mb-4">Easy Exchange Process</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Not completely satisfied with your purchase? No worries! We make exchanges simple and hassle-free.
          </p>
        </div>

        {/* Exchange Steps */}
        <div className="mb-16">
          <h2 className="text-2xl font-serif font-semibold text-center mb-12">
            How Exchange Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {exchangeSteps.map((step) => (
              <Card key={step.step} className="text-center">
                <CardHeader>
                  <div className="mx-auto bg-primary/10 p-4 rounded-full w-16 h-16 flex items-center justify-center mb-4">
                    <step.icon className="h-8 w-8 text-primary" />
                  </div>
                  <div className="bg-primary text-primary-foreground rounded-full w-8 h-8 flex items-center justify-center mx-auto mb-2 text-sm font-bold">
                    {step.step}
                  </div>
                  <CardTitle className="text-lg">{step.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm">
                    {step.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Exchange Policy Highlights */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <Card>
            <CardHeader>
              <CardTitle className="text-xl font-serif">Exchange Policy Highlights</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="bg-success/20 p-1 rounded-full">
                  <div className="w-2 h-2 bg-success rounded-full"></div>
                </div>
                <div>
                  <h4 className="font-medium">7-Day Exchange Window</h4>
                  <p className="text-sm text-muted-foreground">
                    Exchange your item within 7 days of delivery
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="bg-success/20 p-1 rounded-full">
                  <div className="w-2 h-2 bg-success rounded-full"></div>
                </div>
                <div>
                  <h4 className="font-medium">Free Pickup Service</h4>
                  <p className="text-sm text-muted-foreground">
                    We'll pick up the item from your doorstep at no extra cost
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="bg-success/20 p-1 rounded-full">
                  <div className="w-2 h-2 bg-success rounded-full"></div>
                </div>
                <div>
                  <h4 className="font-medium">Original Condition Required</h4>
                  <p className="text-sm text-muted-foreground">
                    Items should be unworn with original tags attached
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="bg-success/20 p-1 rounded-full">
                  <div className="w-2 h-2 bg-success rounded-full"></div>
                </div>
                <div>
                  <h4 className="font-medium">Quick Processing</h4>
                  <p className="text-sm text-muted-foreground">
                    Exchanges processed within 3-5 business days
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-xl font-serif">Valid Exchange Reasons</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {exchangeReasons.map((reason, index) => (
                  <li key={index} className="flex items-center space-x-3">
                    <div className="bg-primary/20 p-1 rounded-full">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                    </div>
                    <span className="text-sm">{reason}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 p-4 bg-muted/50 rounded-lg">
                <h4 className="font-medium mb-2">Important Note:</h4>
                <p className="text-sm text-muted-foreground">
                  Custom or personalized items cannot be exchanged unless there's a manufacturing defect.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-muted/30 rounded-lg p-8">
          <h3 className="text-2xl font-serif font-semibold mb-4">
            Need to Exchange an Item?
          </h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Start your exchange process now or contact our customer service team for assistance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg">
              <Link to="/account/orders">
                View My Orders
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/contact">
                Contact Support
              </Link>
            </Button>
          </div>
        </div>

        {/* Additional Information */}
        <div className="mt-12 text-center">
          <p className="text-sm text-muted-foreground">
            For detailed terms and conditions, please refer to our{' '}
            <Link to="/exchange-policy" className="text-primary hover:underline">
              Exchange Policy
            </Link>{' '}
            page.
          </p>
        </div>
      </div>
    </Layout>
  );
};

export default Exchange;