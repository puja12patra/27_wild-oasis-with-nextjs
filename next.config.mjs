// /** @type {import('next').NextConfig} */
// const nextConfig = {};

// export default nextConfig;

/** @type {import('next').NextConfig} */
const nextConfig = {
  //To get images successfully from supabase we need to change in this config file of next.js because images in next js component hoised somewhere else. Simple way to access SUPABASE IMAGE URL
  //  SUPABASE_IMAGE_URL =
  // "https://ptblboatccgsccmniktl.supabase.co/storage/v1/object/public/cabin-images";
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "ptblboatccgsccmniktl.supabase.co",
      },
        {
        protocol: "https",
        hostname: "flagcdn.com",
      },
    ],
  },

  //output: "export"
};

export default nextConfig;
