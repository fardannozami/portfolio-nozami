/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // /blog renders on demand (?page=), so its function needs the articles at runtime.
  outputFileTracingIncludes: {
    "/blog": ["./content/posts/**/*"],
  },
  // Old article URLs. Paths with a dot are cover images in public/blog.
  async redirects() {
    return [{ source: "/blog/:slug([^.]+)", destination: "/:slug", permanent: true }]
  },
}

export default nextConfig
