import { useParams } from 'react-router-dom';
import Layout from '@/components/Layout';
import ProductCard from '@/components/ProductCard';
import { collections, sampleProducts } from '@/data/products';

const CollectionPage = () => {
  const { handle } = useParams();
  
  // Find collection by handle
  const collection = collections.find(c => c.handle === handle);
  
  // Filter products by collection
  const collectionProducts = sampleProducts.filter(product => 
    product.collections.includes(handle || '')
  );

  if (!collection) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-12 text-center">
          <h1 className="text-2xl font-bold mb-4">Collection Not Found</h1>
          <p className="text-muted-foreground">The collection you're looking for doesn't exist.</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Collection Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-serif font-bold mb-4">{collection.title}</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {collection.description}
          </p>
        </div>

        {/* Products Grid */}
        {collectionProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {collectionProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">
              No products found in this collection.
            </p>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default CollectionPage;