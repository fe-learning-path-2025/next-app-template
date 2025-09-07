import withBundleAnalyzer from "@next/bundle-analyzer";
const withAnalyzer = withBundleAnalyzer({ enabled: process.env.ANALYZER === "true" });

const nextConfig = {
  experimental: {
    typedRoutes: true
  }
};

export default withAnalyzer(nextConfig);
