import { useState } from 'react';
import { Heart, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import Layout from '@/components/Layout';
import { Link } from 'react-router-dom';

const Wishlist = () => {
  // Mock wishlist data
  const [wishlistItems, setWishlistItems] = useState([
    {
      id: 1,
      name: 'Elegant Blue Short Kurti',
      handle: 'elegant-blue-short-kurti',
      price: 1299,
      originalPrice: 1599,
      image: '/src/assets/short-kurti-blue.jpg',
      inStock: true
    },
    {
      id: 2,
      name: 'Traditional Long Kurti',
      handle: 'traditional-long-kurti',
      price: 1200,
      originalPrice: null,
      image: '/src/assets/long-kurti-maroon.jpg',
      inStock: false
    },
    {
      id: 3,
      name: 'Golden Farshi Salwar Suit',
      handle: 'golden-farshi-salwar-suit',
      price: 1899,
      originalPrice: 2199,
      image: '/src/assets/farshi-salwar-gold.jpg',
      inStock: true
    }
  ]);

  const { toast } = useToast();

  const removeFromWishlist = (id: number) => {
    setWishlistItems(prev => prev.filter(item => item.id !== id));
    toast({
      title: "Removed from Wishlist",
      description: "Item has been removed from your wishlist.",
    });
  };

  const addToCart = (item: any) => {
    if (!item.inStock) return;
    
    toast({
      title: "Added to Cart",
      description: `${item.name} has been added to your cart.`,
    });
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-serif font-bold mb-2">My Wishlist</h1>
            <p className="text-muted-foreground">
              Save your favorite items for later ({wishlistItems.length} items)
            </p>
          </div>

          {wishlistItems.length === 0 ? (
            <Card>
              <CardContent className="text-center py-12">
                <Heart className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Your wishlist is empty</h3>
                <p className="text-muted-foreground mb-6">
                  Start adding items you love to keep track of them
                </p>
                <Button asChild>
                  <Link to="/catalog">Browse Products</Link>
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {wishlistItems.map((item) => (
                <Card key={item.id} className="group overflow-hidden">
                  <CardContent className="p-0">
                    <div className="relative">
                      <Link to={`/products/${item.handle}`}>
                        <div className="aspect-[3/4] overflow-hidden">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        </div>
                      </Link>
                      
                      <Button
                        variant="ghost"
                        size="icon"
                        className="absolute top-2 right-2 bg-white/90 hover:bg-white"
                        onClick={() => removeFromWishlist(item.id)}
                      >
                        <Heart className="h-4 w-4 fill-primary text-primary" />
                      </Button>

                      {!item.inStock && (
                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                          <span className="bg-white text-black px-4 py-2 text-sm font-medium rounded">
                            Out of Stock
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="p-4">
                      <Link to={`/products/${item.handle}`}>
                        <h3 className="font-medium mb-2 hover:text-primary transition-colors line-clamp-2">
                          {item.name}
                        </h3>
                      </Link>
                      
                      <div className="flex items-center gap-2 mb-4">
                        <span className="text-lg font-bold">
                          ₹{item.price.toLocaleString()}
                        </span>
                        {item.originalPrice && (
                          <span className="text-sm text-muted-foreground line-through">
                            ₹{item.originalPrice.toLocaleString()}
                          </span>
                        )}
                      </div>

                      <div className="flex gap-2">
                        <Button 
                          className="flex-1"
                          disabled={!item.inStock}
                          onClick={() => addToCart(item)}
                        >
                          <ShoppingBag className="h-4 w-4 mr-2" />
                          {item.inStock ? 'Add to Cart' : 'Out of Stock'}
                        </Button>
                        <Button 
                          variant="outline" 
                          size="icon"
                          onClick={() => removeFromWishlist(item.id)}
                        >
                          <Heart className="h-4 w-4 fill-primary text-primary" />
                        </Button>
                      </div>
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

export default Wishlist;