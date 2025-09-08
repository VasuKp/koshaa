import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Minus, Plus, Heart, Share2, Truck, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import Layout from '@/components/Layout';
import ProductCard from '@/components/ProductCard';
import { sampleProducts } from '@/data/products';
import { useToast } from '@/hooks/use-toast';

const ProductDetail = () => {
  const { handle } = useParams();
  const { toast } = useToast();
  const [selectedVariant, setSelectedVariant] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  // Find product by handle
  const product = sampleProducts.find(p => p.handle === handle);

  if (!product) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-12 text-center">
          <h1 className="text-2xl font-bold mb-4">Product Not Found</h1>
          <p className="text-muted-foreground">The product you're looking for doesn't exist.</p>
        </div>
      </Layout>
    );
  }

  const discountPercentage = product.compareAtPrice 
    ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
    : 0;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const handleAddToCart = () => {
    if (!selectedVariant) {
      toast({
        title: "Please select a size",
        description: "Choose a size before adding to cart.",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Added to Cart!",
      description: `${product.title} has been added to your cart.`,
    });
  };

  const relatedProducts = sampleProducts.filter(p => 
    p.id !== product.id && 
    p.collections.some(collection => product.collections.includes(collection))
  ).slice(0, 3);

  return (
    <Layout>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="aspect-[3/4] rounded-lg overflow-hidden">
              <img
                src={product.images[selectedImageIndex]}
                alt={product.title}
                className="w-full h-full object-cover"
              />
            </div>
            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImageIndex(index)}
                    className={`aspect-square rounded-md overflow-hidden border-2 ${
                      selectedImageIndex === index ? 'border-primary' : 'border-border'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.title} view ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-serif font-bold mb-2">{product.title}</h1>
              <div className="flex items-center gap-2 mb-4">
                {product.badge && (
                  <Badge 
                    className={`
                      ${product.badge === 'Sale' ? 'bg-destructive text-destructive-foreground' : ''}
                      ${product.badge === 'New' ? 'bg-success text-success-foreground' : ''}
                      ${product.badge === 'Sold Out' ? 'bg-muted text-muted-foreground' : ''}
                    `}
                  >
                    {product.badge}
                  </Badge>
                )}
                {discountPercentage > 0 && (
                  <Badge variant="secondary">
                    {discountPercentage}% OFF
                  </Badge>
                )}
              </div>
              
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl font-bold">
                  {formatPrice(product.price)}
                </span>
                {product.compareAtPrice && (
                  <span className="text-xl text-muted-foreground line-through">
                    {formatPrice(product.compareAtPrice)}
                  </span>
                )}
              </div>

              <p className="text-muted-foreground leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Size Selection */}
            <div>
              <label className="text-sm font-medium mb-3 block">
                Size *
              </label>
              <Select value={selectedVariant} onValueChange={setSelectedVariant}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select a size" />
                </SelectTrigger>
                <SelectContent>
                  {product.variants.map(variant => (
                    <SelectItem 
                      key={variant.id} 
                      value={variant.id}
                      disabled={!variant.available}
                    >
                      {variant.option1} {variant.option2 ? `- ${variant.option2}` : ''}
                      {!variant.available && ' (Out of Stock)'}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Quantity */}
            <div>
              <label className="text-sm font-medium mb-3 block">
                Quantity
              </label>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="w-12 text-center font-medium">{quantity}</span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(quantity + 1)}
                  disabled={quantity >= 10}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3">
              <Button 
                onClick={handleAddToCart}
                disabled={!product.available}
                className="w-full"
                size="lg"
              >
                {product.available ? 'Add to Cart' : 'Sold Out'}
              </Button>
              <div className="flex gap-3">
                <Button variant="outline" size="icon">
                  <Heart className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon">
                  <Share2 className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Product Details Accordion */}
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="delivery">
                <AccordionTrigger className="flex items-center">
                  <div className="flex items-center">
                    <Truck className="h-4 w-4 mr-2" />
                    Delivery & Returns
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-2 text-sm">
                    <p>• Free shipping on orders above ₹500</p>
                    <p>• Standard delivery: 3-7 business days</p>
                    <p>• Express delivery available in metro cities</p>
                    <p>• Cash on delivery available</p>
                    <p>• Easy 7-day exchange policy</p>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="details">
                <AccordionTrigger>Product Details</AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-2 text-sm">
                    <p><strong>Fabric:</strong> {product.fabric || 'Cotton Blend'}</p>
                    <p><strong>Care:</strong> {product.care || 'Machine wash cold'}</p>
                    <p><strong>SKU:</strong> {product.sku}</p>
                    {product.sizeGuide && (
                      <p><strong>Size Guide:</strong> {product.sizeGuide}</p>
                    )}
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="exchange">
                <AccordionTrigger className="flex items-center">
                  <div className="flex items-center">
                    <RotateCcw className="h-4 w-4 mr-2" />
                    Exchange Policy
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-2 text-sm">
                    <p>• 7-day exchange window from delivery date</p>
                    <p>• Items must be in original condition with tags</p>
                    <p>• Free pickup service available</p>
                    <p>• Exchange processed within 3-5 business days</p>
                    <p>• Quality issues addressed immediately</p>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-20">
            <h2 className="text-2xl font-serif font-bold mb-8">You May Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default ProductDetail;