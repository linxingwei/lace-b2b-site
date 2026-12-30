/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: "/products/lace-fabric", destination: "/types-of-lace-fabric", statusCode: 301 },
      { source: "/products/border-lace-trim", destination: "/lace-trim", statusCode: 301 },
      { source: "/products/corded-lace-trim", destination: "/lace-trim", statusCode: 301 },
      { source: "/products/bridal-lace-fabric", destination: "/bridal-lace", statusCode: 301 },
      { source: "/products/lace-applique", destination: "/bridal-lace-applique", statusCode: 301 },
      { source: "/products/pearl-trim-lace", destination: "/bridal-lace", statusCode: 301 },
      { source: "/collections/lace-trim", destination: "/lace-trim", statusCode: 301 },
      { source: "/collections/lace-fabric", destination: "/types-of-lace-fabric", statusCode: 301 },
      { source: "/collections/ruffle-lace-trim", destination: "/lace-wholesale", statusCode: 301 },
      { source: "/blog/what-is-lace-fabric-types-uses-and-how-to-choose", destination: "/types-of-lace-fabric", statusCode: 301 },
      { source: "/blog/how-to-source-lace-from-china-a-complete-guide-for-buyers", destination: "/lace-wholesale", statusCode: 301 },
      { source: "/blog/velora-lace-factory-a-closer-look-at-lace-production-in-guangzhou", destination: "/about", statusCode: 301 },
    ];
  },
};

export default nextConfig;
