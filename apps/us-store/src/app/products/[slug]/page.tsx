
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import {
  createMetadata,
  createProductSchema,
  createBreadcrumbSchema,
} from '@org/seo';

import { products } from '../../../data/products';

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

const siteUrl = 'https://www.us-store.com';

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;

  const product = products.find((item) => item.slug === slug);

  if (!product) {
    return createMetadata({
      title: 'Product not found | US Store',
      description: 'The requested product could not be found.',
      noIndex: true,
    });
  }

  return createMetadata({
    title: `${product.name} | US Store`,
    description: product.description,
    canonical: `${siteUrl}/products/${product.slug}`,
    image: product.image,
  });
}

export default async function ProductPage({
  params,
}: ProductPageProps) {
  const { slug } = await params;

  const product = products.find((item) => item.slug === slug);

  if (!product) {
    notFound();
  }

  const productSchema = createProductSchema({
    name: product.name,
    description: product.description,
    image: product.image,
    url: `${siteUrl}/products/${product.slug}`,
    price: product.price,
    currency: product.currency,
    availability: product.availability,
  });

  const breadcrumbSchema = createBreadcrumbSchema([
    {
      name: 'Home',
      url: siteUrl,
    },
    {
      name: 'Televisions',
      url: `${siteUrl}/categories/televisores`,
    },
    {
      name: product.name,
      url: `${siteUrl}/products/${product.slug}`,
    },
  ]);

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productSchema).replace(/</g, '\\u003c'),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema).replace(/</g, '\\u003c'),
        }}
      />

      <h1>{product.name}</h1>

      <p>{product.description}</p>

      <p>
        {product.currency} {product.price}
      </p>

      <p>
        Availability: {product.availability}
      </p>
    </main>
  );
}
