import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Product } from '@/types/product';

interface ProductCardProps {
  product: Product;
  className?: string;
}

const ProductCard = ({ product, className = '' }: ProductCardProps) => {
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

  return (
    <div className={`group relative bg-card rounded-lg overflow-hidden shadow-product hover:shadow-elegant transition-transform duration-500 ease-out will-change-transform perspective-1000 ${className}`}>
      {/* Product Image */}
      <Link to={`/products/${product.handle}`} className="block relative overflow-hidden">
        <div className="aspect-[3/4] bg-muted transform-gpu transition-transform duration-500 ease-out will-change-transform group-hover:[transform:rotateX(3deg)_rotateY(-3deg)_translateY(-4px)_scale(1.02)]">
          <img
            src={product.images[0]}
            alt={product.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 group-hover:rotate-1"
            loading="lazy"
          />
        </div>
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.badge && (
            <Badge 
              className={`
                text-xs font-medium
                ${product.badge === 'Sale' ? 'bg-destructive text-destructive-foreground' : ''}
                ${product.badge === 'New' ? 'bg-success text-success-foreground' : ''}
                ${product.badge === 'Sold Out' ? 'bg-muted text-muted-foreground' : ''}
              `}
            >
              {product.badge}
            </Badge>
          )}
          {discountPercentage > 0 && (
            <Badge variant="secondary" className="text-xs font-medium">
              {discountPercentage}% OFF
            </Badge>
          )}
        </div>

        {/* Wishlist removed as requested */}

        {/* Quick Actions Overlay */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <Button 
            className="w-full text-white bg-transparent border-2 border-white/90 backdrop-blur-sm hover:bg-white hover:text-primary"
            variant="outline"
            size="sm"
          >
            <ShoppingBag className="h-4 w-4 mr-2" />
            Quick Add
          </Button>
        </div>
      </Link>

      {/* Product Details */}
      <div className="p-4">
        <Link to={`/products/${product.handle}`}>
          <h3 className="font-medium text-base line-clamp-2 hover:text-primary transition-colors">
            {product.title}
          </h3>
        </Link>
        
        <div className="mt-2 flex items-center gap-2">
          <span className="text-lg font-semibold">
            {formatPrice(product.price)}
          </span>
          {product.compareAtPrice && (
            <span className="text-sm text-muted-foreground line-through">
              {formatPrice(product.compareAtPrice)}
            </span>
          )}
        </div>

        {/* Size Options Preview */}
        {product.variants.length > 0 && (
          <div className="mt-3 flex items-center gap-1">
            <span className="text-xs text-muted-foreground">Sizes:</span>
            <div className="flex gap-1">
              {[...new Set(product.variants.map(v => v.option1))].slice(0, 4).map((size) => (
                <span key={size} className="text-xs px-2 py-1 bg-muted rounded text-muted-foreground">
                  {size}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Availability */}
        {!product.available && (
          <p className="mt-2 text-sm text-destructive font-medium">Sold Out</p>
        )}
      </div>
    </div>
  );
};

export default ProductCard;