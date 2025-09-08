import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import Layout from '@/components/Layout';
import { collections } from '@/data/products';

const Collections = () => {
  return (
    <Layout>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-serif font-bold mb-4">Our Collections</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Discover our carefully curated collections, each telling a unique story of 
            traditional craftsmanship and contemporary design.
          </p>
        </div>

        {/* Collections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {collections.map((collection, index) => (
            <Card 
              key={collection.id} 
              className={`group overflow-hidden border-0 shadow-product hover:shadow-elegant transition-all duration-500 ${
                index === 0 ? 'bg-kurti-accent' : 
                index === 1 ? 'bg-salwar-accent' : 
                'bg-farshi-accent'
              }`}
            >
              <CardContent className="p-0">
                <div className="relative overflow-hidden">
                  <div className="aspect-[4/3]">
                    <img
                      src={collection.image}
                      alt={collection.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <h3 className="text-2xl font-serif font-bold text-white mb-2">
                      {collection.title}
                    </h3>
                    <p className="text-white/90 text-sm mb-4 line-clamp-3">
                      {collection.description}
                    </p>
                    <Button 
                      asChild 
                      variant="secondary" 
                      size="sm"
                      className="bg-white/90 text-primary hover:bg-white"
                    >
                      <Link to={`/collections/${collection.handle}`}>
                        Explore Collection
                      </Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Featured Benefits */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div>
            <h3 className="font-serif font-semibold text-lg mb-2">Premium Quality</h3>
            <p className="text-muted-foreground text-sm">
              Each piece is carefully crafted with attention to detail and quality fabrics
            </p>
          </div>
          <div>
            <h3 className="font-serif font-semibold text-lg mb-2">Timeless Design</h3>
            <p className="text-muted-foreground text-sm">
              Classic designs that never go out of style, perfect for any occasion
            </p>
          </div>
          <div>
            <h3 className="font-serif font-semibold text-lg mb-2">Authentic Heritage</h3>
            <p className="text-muted-foreground text-sm">
              Traditional techniques merged with contemporary aesthetics
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Collections;