import Layout from '@/components/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const ExchangePolicy = () => {
  return (
    <Layout>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-serif font-bold text-center mb-8">Exchange Policy</h1>
          
          <div className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>Exchange Eligibility</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-sm max-w-none">
                <p>At Gultarang, we want you to be completely satisfied with your purchase. We offer exchanges under the following conditions:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Items must be exchanged within 7 days of delivery</li>
                  <li>Products must be in original condition with all tags attached</li>
                  <li>Items should be unworn, unwashed, and unaltered</li>
                  <li>Original packaging and accessories must be included</li>
                  <li>Exchange request must be initiated through your account or customer service</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Exchange Process</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-sm max-w-none">
                <h4>Step 1: Initiate Exchange</h4>
                <p>Log into your account and navigate to "My Orders" to initiate an exchange request. Select the item and reason for exchange.</p>
                
                <h4>Step 2: Schedule Pickup</h4>
                <p>Once your request is approved, we'll schedule a pickup from your address at your convenience. Our delivery partner will collect the item.</p>
                
                <h4>Step 3: Quality Check</h4>
                <p>Upon receiving your item, our quality team will inspect it to ensure it meets our exchange criteria.</p>
                
                <h4>Step 4: Exchange Processing</h4>
                <p>If approved, we'll process your exchange and ship the replacement item. If declined, the original item will be shipped back to you.</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Non-Exchangeable Items</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-sm max-w-none">
                <p>The following items cannot be exchanged:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Custom or personalized items</li>
                  <li>Items damaged due to misuse or normal wear</li>
                  <li>Products returned without original tags</li>
                  <li>Items purchased during final sale or clearance</li>
                  <li>Altered or modified products</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Exchange Fees & Charges</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-sm max-w-none">
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Pickup Service:</strong> Free pickup service available across India</li>
                  <li><strong>Size/Color Exchange:</strong> No additional charges for size or color exchanges (subject to availability)</li>
                  <li><strong>Style Exchange:</strong> Price difference, if any, will be adjusted in your favor or charged accordingly</li>
                  <li><strong>Quality Issues:</strong> Full replacement at no cost for manufacturing defects</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Processing Time</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-sm max-w-none">
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Pickup Scheduling:</strong> Within 24-48 hours of request approval</li>
                  <li><strong>Quality Check:</strong> 1-2 business days after pickup</li>
                  <li><strong>Exchange Processing:</strong> 2-3 business days after approval</li>
                  <li><strong>Delivery:</strong> 3-7 business days (standard shipping)</li>
                </ul>
                <p className="mt-4">Total exchange process typically takes 7-14 business days from pickup to delivery.</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Important Terms</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-sm max-w-none">
                <ul className="list-disc pl-6 space-y-2">
                  <li>Each item can be exchanged only once</li>
                  <li>Exchange requests cannot be cancelled once pickup is scheduled</li>
                  <li>Original payment method details may be required for processing</li>
                  <li>Gultarang reserves the right to refuse exchanges that don't meet our criteria</li>
                  <li>This policy is subject to change without prior notice</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-sm max-w-none">
                <p>For exchange-related queries or assistance:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Email:</strong> support@gultarang.com</li>
                  <li><strong>Phone:</strong> +91 98765 43210</li>
                  <li><strong>WhatsApp:</strong> +91 87654 32109</li>
                  <li><strong>Business Hours:</strong> Monday to Saturday, 10:00 AM - 8:00 PM</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ExchangePolicy;