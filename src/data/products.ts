import { Product, Collection } from '@/types/product';
import shortKurtiBlueImage from '@/assets/short-kurti-blue.jpg';
import longKurtiMaroonImage from '@/assets/long-kurti-maroon.jpg';
import farshiSalwarGoldImage from '@/assets/farshi-salwar-gold.jpg';

export const collections: Collection[] = [
  {
    id: 'short-kurti',
    title: 'Short Kurti',
    handle: 'short-kurti',
    description: 'Elegant short kurtis perfect for everyday wear and casual occasions.',
    image: shortKurtiBlueImage,
    seo: {
      title: 'Short Kurti Collection - Gultarang',
      description: 'Shop our beautiful collection of short kurtis in various styles and colors.'
    }
  },
  {
    id: 'long-kurti',
    title: 'Long Kurti',
    handle: 'long-kurti',
    description: 'Beautiful long kurtis that combine traditional elegance with modern style.',
    image: longKurtiMaroonImage,
    seo: {
      title: 'Long Kurti Collection - Gultarang',
      description: 'Discover our stunning long kurti collection for formal and festive occasions.'
    }
  },
  {
    id: 'farshi-salwar-suit',
    title: 'Farshi Salwar Suit',
    handle: 'farshi-salwar-suit',
    description: 'Traditional Farshi Salwar Suits that celebrate timeless Indian fashion.',
    image: farshiSalwarGoldImage,
    seo: {
      title: 'Farshi Salwar Suit Collection - Gultarang',
      description: 'Explore our exquisite Farshi Salwar Suit collection for special occasions.'
    }
  }
];

export const sampleProducts: Product[] = [
  // Short Kurti Collection
  {
    id: 'sk-001',
    title: 'Embroidered Cotton Short Kurti',
    handle: 'embroidered-cotton-short-kurti',
    description: 'Beautiful embroidered cotton short kurti with intricate detailing. Perfect for casual wear and office.',
    images: [shortKurtiBlueImage, shortKurtiBlueImage, shortKurtiBlueImage],
    price: 1599,
    compareAtPrice: 2199,
    available: true,
    sku: 'SK001',
    variants: [
      {
        id: 'sk-001-s-blue',
        title: 'Small / Blue',
        option1: 'S',
        option2: 'Blue',
        price: 1599,
        compareAtPrice: 2199,
        available: true,
        inventory: 15,
        sku: 'SK001-S-BLUE'
      },
      {
        id: 'sk-001-m-blue',
        title: 'Medium / Blue',
        option1: 'M',
        option2: 'Blue',
        price: 1599,
        compareAtPrice: 2199,
        available: true,
        inventory: 12,
        sku: 'SK001-M-BLUE'
      },
      {
        id: 'sk-001-l-blue',
        title: 'Large / Blue',
        option1: 'L',
        option2: 'Blue',
        price: 1599,
        compareAtPrice: 2199,
        available: true,
        inventory: 8,
        sku: 'SK001-L-BLUE'
      }
    ],
    collections: ['short-kurti'],
    tags: ['embroidered', 'cotton', 'casual', 'office'],
    featured: true,
    badge: 'Sale',
    fabric: '100% Cotton',
    care: 'Machine wash cold, hang dry',
    seo: {
      title: 'Embroidered Cotton Short Kurti - Blue',
      description: 'Shop this beautiful embroidered cotton short kurti in blue. Perfect for casual and office wear.'
    }
  },
  {
    id: 'sk-002',
    title: 'Floral Print Short Kurti',
    handle: 'floral-print-short-kurti',
    description: 'Trendy floral print short kurti in soft rayon fabric. Comfortable and stylish for daily wear.',
    images: [shortKurtiBlueImage, shortKurtiBlueImage],
    price: 1299,
    available: true,
    sku: 'SK002',
    variants: [
      {
        id: 'sk-002-s-pink',
        title: 'Small / Pink',
        option1: 'S',
        option2: 'Pink',
        price: 1299,
        available: true,
        inventory: 20,
        sku: 'SK002-S-PINK'
      },
      {
        id: 'sk-002-m-pink',
        title: 'Medium / Pink',
        option1: 'M',
        option2: 'Pink',
        price: 1299,
        available: true,
        inventory: 18,
        sku: 'SK002-M-PINK'
      }
    ],
    collections: ['short-kurti'],
    tags: ['floral', 'rayon', 'casual', 'trendy'],
    featured: false,
    badge: 'New',
    fabric: '100% Rayon',
    care: 'Hand wash recommended',
    seo: {
      title: 'Floral Print Short Kurti - Pink',
      description: 'Beautiful floral print short kurti in soft rayon fabric. Perfect for casual wear.'
    }
  },
  // Long Kurti Collection
  {
    id: 'lk-001',
    title: 'Elegant Long Kurti with Dupatta',
    handle: 'elegant-long-kurti-dupatta',
    description: 'Sophisticated long kurti set with matching dupatta. Perfect for festive occasions and parties.',
    images: [longKurtiMaroonImage, longKurtiMaroonImage, longKurtiMaroonImage],
    price: 2999,
    compareAtPrice: 3999,
    available: true,
    sku: 'LK001',
    variants: [
      {
        id: 'lk-001-s-maroon',
        title: 'Small / Maroon',
        option1: 'S',
        option2: 'Maroon',
        price: 2999,
        compareAtPrice: 3999,
        available: true,
        inventory: 10,
        sku: 'LK001-S-MAROON'
      },
      {
        id: 'lk-001-m-maroon',
        title: 'Medium / Maroon',
        option1: 'M',
        option2: 'Maroon',
        price: 2999,
        compareAtPrice: 3999,
        available: true,
        inventory: 8,
        sku: 'LK001-M-MAROON'
      }
    ],
    collections: ['long-kurti'],
    tags: ['elegant', 'festive', 'dupatta', 'party'],
    featured: true,
    badge: 'Sale',
    fabric: 'Silk Blend',
    care: 'Dry clean only',
    seo: {
      title: 'Elegant Long Kurti with Dupatta - Maroon',
      description: 'Shop this elegant long kurti set with matching dupatta. Perfect for festive occasions.'
    }
  },
  // Farshi Salwar Suit Collection
  {
    id: 'fs-001',
    title: 'Traditional Farshi Salwar Suit',
    handle: 'traditional-farshi-salwar-suit',
    description: 'Exquisite traditional Farshi Salwar Suit with heavy embroidery and intricate work. Perfect for weddings and special occasions.',
    images: [farshiSalwarGoldImage, farshiSalwarGoldImage, farshiSalwarGoldImage, farshiSalwarGoldImage],
    price: 8999,
    compareAtPrice: 12999,
    available: true,
    sku: 'FS001',
    variants: [
      {
        id: 'fs-001-s-gold',
        title: 'Small / Gold',
        option1: 'S',
        option2: 'Gold',
        price: 8999,
        compareAtPrice: 12999,
        available: true,
        inventory: 5,
        sku: 'FS001-S-GOLD'
      },
      {
        id: 'fs-001-m-gold',
        title: 'Medium / Gold',
        option1: 'M',
        option2: 'Gold',
        price: 8999,
        compareAtPrice: 12999,
        available: true,
        inventory: 3,
        sku: 'FS001-M-GOLD'
      }
    ],
    collections: ['farshi-salwar-suit'],
    tags: ['traditional', 'wedding', 'embroidery', 'special-occasion'],
    featured: true,
    badge: 'Sale',
    fabric: 'Pure Silk with Zari Work',
    care: 'Dry clean only',
    seo: {
      title: 'Traditional Farshi Salwar Suit - Gold',
      description: 'Exquisite traditional Farshi Salwar Suit with heavy embroidery. Perfect for weddings.'
    }
  }
];

export const featuredProducts = sampleProducts.filter(product => product.featured);