import { describe, expect, it } from 'vitest';
import { createMetadata } from './seo.js';

describe('createMetadata', () => {
  it('should generate basic SEO metadata', () => {
    const metadata = createMetadata({
      title: 'US Store | Online Shopping',
      description: 'Shop online at US Store',
    });

    expect(metadata.title).toBe('US Store | Online Shopping');
    expect(metadata.description).toBe('Shop online at US Store');
  });

  it('should generate canonical URL', () => {
    const metadata = createMetadata({
      title: 'US Store',
      description: 'Online shopping',
      canonical: 'https://example.com',
    });

    expect(metadata.alternates?.canonical).toBe('https://example.com');
  });

  it('should disable indexing when noIndex is true', () => {
    const metadata = createMetadata({
      title: 'Private page',
      description: 'Private content',
      noIndex: true,
    });

    expect(metadata.robots).toEqual({
      index: false,
      follow: false,
    });
  });
});