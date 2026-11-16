// Images uploaded in AllInOneAdmin are served from <cms host>/uploads/...,
// so the optimizer is pointed at the CMS host rather than the API path.
const apiUrl = new URL(
  process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:8000/api/shop/rava",
);

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  images: {
    // The backend is reached over a private network (Docker service network
    // in prod/compose, loopback in local dev) — Next's image optimizer
    // otherwise refuses to fetch from any host that resolves to a private
    // IP, regardless of remotePatterns, since that's normally an SSRF risk.
    // The upstream host is pinned to our own backend via remotePatterns
    // above, so allowing a private-IP resolution here is safe.
    dangerouslyAllowLocalIP: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
        pathname: "/**",
      },
      {
        protocol: apiUrl.protocol.replace(":", ""),
        hostname: apiUrl.hostname,
        port: apiUrl.port,
        pathname: "/uploads/**",
      },
    ],
  },
};

export default nextConfig;
