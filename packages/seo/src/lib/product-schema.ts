
export interface ProductSchemaOptions {
    name: string;
    description: string;
    image: string;
    url: string;
    price: number;
    currency: string;
    availability: 'InStock' | 'OutOfStock';
  }

  export function createProductSchema(product: ProductSchemaOptions) {
    return {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.name,
      description: product.description,
      image: product.image,
      url: product.url,
      offers: {
        '@type': 'Offer',
        url: product.url,
        price: product.price,
        priceCurrency: product.currency,
        availability: `https://schema.org/${product.availability}`,
      },
    };
  }
