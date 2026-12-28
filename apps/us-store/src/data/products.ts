export interface Product {
    id: string;
    slug: string;
    name: string;
    description: string;
    price: number;
    currency: string;
    image: string;
    availability: 'InStock' | 'OutOfStock';
    category: string;
  }

  export const products: Product[] = [
    {
      id: '1',
      slug: 'samsung-smart-tv-55',
      name: 'Samsung Smart TV 55 pulgadas',
      description:
        'Smart TV Samsung de 55 pulgadas con resolución 4K UHD y tecnología HDR.',
      price: 599.99,
      currency: 'USD',
      image: 'https://placehold.co/800x600',
      availability: 'InStock',
      category: 'televisores',
    },
    {
      id: '2',
      slug: 'lg-smart-tv-65',
      name: 'LG Smart TV 65 pulgadas',
      description:
        'Smart TV LG de 65 pulgadas con resolución 4K y webOS.',
      price: 899.99,
      currency: 'USD',
      image: 'https://placehold.co/800x600',
      availability: 'OutOfStock',
      category: 'televisores',
    },
  ];