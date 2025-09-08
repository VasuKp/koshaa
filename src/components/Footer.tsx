import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Instagram } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsLoading(true);
    // Simulate newsletter signup
    setTimeout(() => {
      toast({
        title: "Newsletter Subscription",
        description: "Thank you for subscribing to our newsletter!",
      });
      setEmail('');
      setIsLoading(false);
    }, 1000);
  };

  const paymentMethods = [
    { name: 'Visa', icon: '💳' },
    { name: 'Mastercard', icon: '💳' },
    { name: 'UPI', icon: '📱' },
    { name: 'Paytm', icon: '📱' },
    { name: 'COD', icon: '💵' },
  ];

  return (
    <footer className="bg-muted/30 border-t">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Newsletter Section */}
        <div className="py-12 border-b">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-2xl font-serif font-semibold mb-4">
              Stay Updated with Koshaa
            </h3>
            <p className="text-muted-foreground mb-8">
              Subscribe to our newsletter and be the first to know about our latest collections, 
              exclusive offers, and fashion trends.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="flex gap-3 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1"
              />
              <Button type="submit" disabled={isLoading}>
                {isLoading ? 'Subscribing...' : 'Subscribe'}
              </Button>
            </form>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center mb-4">
              <h2 className="text-xl font-serif font-bold">Koshaa</h2>
            </Link>
            <p className="text-muted-foreground mb-6 text-sm leading-relaxed">
              Discover timeless elegance with our curated collection of traditional 
              and contemporary Indian fashion. Quality craftsmanship, authentic designs.
            </p>
            <div className="flex items-center space-x-4">
              <a
                href="https://instagram.com/koshaa"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link 
                  to="/catalog" 
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  All Products
                </Link>
              </li>
              <li>
                <Link 
                  to="/collections/short-kurti" 
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Short Kurti
                </Link>
              </li>
              <li>
                <Link 
                  to="/collections/long-kurti" 
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Long Kurti
                </Link>
              </li>
              <li>
                <Link 
                  to="/collections/farshi-salwar-suit" 
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Farshi Salwar Suit
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="font-semibold mb-4">Customer Service</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link 
                  to="/contact" 
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link 
                  to="/exchange" 
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Exchange
                </Link>
              </li>
              <li>
                <Link 
                  to="/exchange-policy" 
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Exchange Policy
                </Link>
              </li>
              <li>
                <Link 
                  to="/dispatch-delivery" 
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Dispatch & Delivery
                </Link>
              </li>
              <li>
                <Link 
                  to="/size-guide" 
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Size Guide
                </Link>
              </li>
            </ul>
          </div>

          {/* Payment & Security */}
          <div>
            <h3 className="font-semibold mb-4">We Accept</h3>
            <div className="grid grid-cols-3 gap-2 mb-6">
              {paymentMethods.map((method) => (
                <div
                  key={method.name}
                  className="bg-background border rounded-md p-2 text-center text-xs flex items-center justify-center"
                  title={method.name}
                >
                  <span className="text-lg">{method.icon}</span>
                </div>
              ))}
            </div>
            <div className="text-xs text-muted-foreground">
              <p className="mb-2">Secure payments powered by Stripe</p>
              <p>COD available for orders above ₹500</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-sm text-muted-foreground">
            © 2025, Koshaa. Operated by Jamuna.
          </div>
          <div className="flex items-center space-x-6 text-sm">
            <Link 
              to="/terms" 
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Terms of Service
            </Link>
            <Link 
              to="/privacy" 
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Privacy Policy
            </Link>
            <Link 
              to="/returns" 
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Returns Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;