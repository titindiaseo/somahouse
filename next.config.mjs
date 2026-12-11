/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      {
        source: "/blog/neighbourhood-guide.html",
        destination: "/blog/first-spa-visit.html",
        permanent: true,
      },
    ];
  },
};
export default nextConfig;
