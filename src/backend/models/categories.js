// src/backend/models/categories.js
const categories = [
  {
    id: 'cat1',
    name: 'Electronics',
    slug: 'electronics',
    description: 'Latest gadgets and electronic devices',
    image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    products: ['p1', 'p5', 'p8']
  },
  {
    id: 'cat2',
    name: 'Fashion',
    slug: 'fashion',
    description: 'Trendy clothing and accessories',
    image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    products: ['p2', 'p4', 'p6']
  },
  {
    id: 'cat3',
    name: 'Accessories',
    slug: 'accessories',
    description: 'Essential accessories for everyday use',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    products: ['p3', 'p7']
  },
  {
    id: 'cat4',
    name: 'Home & Living',
    slug: 'home-living',
    description: 'Comfortable and stylish home essentials',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    products: ['p7', 'p8']
  },
  {
    id: 'cat5',
    name: 'Sports & Fitness',
    slug: 'sports-fitness',
    description: 'Gear for your active lifestyle',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    products: ['p4', 'p5']
  },
  {
    id: 'cat6',
    name: 'All Products',
    slug: 'all',
    description: 'Browse our complete collection',
    image: 'https://images.unsplash.com/photo-1607082350899-7e105aa886ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    products: ['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7', 'p8']
  }
]

export default categories