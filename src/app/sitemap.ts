import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: 'https://canoastore.example.com', lastModified: new Date() },
    { url: 'https://canoastore.example.com/catalogo', lastModified: new Date() }
  ];
}
