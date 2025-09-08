import { useState, useEffect } from 'react';
import { Instagram, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface InstagramPost {
  id: string;
  image?: string;
  caption: string;
  permalink: string;
  video?: string; // optional mp4/reel preview URL
}

const InstagramFeed = () => {
  const [posts, setPosts] = useState<InstagramPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // Simulate Instagram API call with sample data
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Sample Instagram posts data
        const samplePosts: InstagramPost[] = [
          {
            id: '1',
            video: '/instagram/sample.mp4',
            image: '/api/placeholder/400/400',
            caption: 'New arrival alert! ✨ Check out our latest kurti collection',
            permalink: 'https://instagram.com/p/sample1'
          },
          {
            id: '2',
            image: '/api/placeholder/400/400',
            caption: 'Elegant Farshi Salwar Suits perfect for special occasions 💫',
            permalink: 'https://instagram.com/p/sample2'
          },
          {
            id: '3',
            image: '/api/placeholder/400/400',
            caption: 'Summer vibes with our floral print collection 🌸',
            permalink: 'https://instagram.com/p/sample3'
          },
          {
            id: '4',
            image: '/api/placeholder/400/400',
            caption: 'Behind the scenes: Crafting traditional beauty 👗',
            permalink: 'https://instagram.com/p/sample4'
          },
          {
            id: '5',
            image: '/api/placeholder/400/400',
            caption: 'Customer love! Thank you for choosing Koshaa ❤️',
            permalink: 'https://instagram.com/p/sample5'
          },
          {
            id: '6',
            image: '/api/placeholder/400/400',
            caption: 'Festive season ready with our premium collection ✨',
            permalink: 'https://instagram.com/p/sample6'
          }
        ];
        
        setPosts(samplePosts);
        setLoading(false);
      } catch (err) {
        setError(true);
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  if (loading) {
    return (
      <section className="py-16 bg-muted/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif font-bold mb-4">Follow Us on Instagram</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="aspect-square bg-muted animate-pulse rounded-lg" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="py-16 bg-muted/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Instagram className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <h2 className="text-3xl font-serif font-bold mb-4">Follow Us on Instagram</h2>
            <p className="text-muted-foreground mb-6">
              Unable to load Instagram posts. Please try again later.
            </p>
            <Button asChild>
              <a
                href="https://instagram.com/koshaa"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center"
              >
                <Instagram className="h-4 w-4 mr-2" />
                Visit Our Instagram
                <ExternalLink className="h-4 w-4 ml-2" />
              </a>
            </Button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-serif font-bold mb-4">Follow Us on Instagram</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Stay connected with our latest collections, styling tips, and behind-the-scenes moments.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          {posts.map((post) => (
            <div key={post.id} className="group relative overflow-hidden rounded-lg aspect-square">
              {post.video ? (
                <video
                  src={post.video}
                  poster={post.image}
                  className="w-full h-full object-cover"
                  autoPlay
                  muted
                  loop
                  playsInline
                />
              ) : (
                <img
                  src={post.image}
                  alt={post.caption}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
              )}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/60 transition-colors duration-300 flex items-center justify-center">
                <Button
                  variant="ghost"
                  size="icon"
                  className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-white hover:text-white hover:bg-white/20"
                  asChild
                >
                  <a
                    href={post.permalink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="h-5 w-5" />
                  </a>
                </Button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button asChild variant="outline" size="lg">
            <a
              href="https://instagram.com/koshaa"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center"
            >
              <Instagram className="h-4 w-4 mr-2" />
              @koshaa
              <ExternalLink className="h-4 w-4 ml-2" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default InstagramFeed;