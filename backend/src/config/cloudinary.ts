import { v2 as cloudinary } from "cloudinary";

const requiredEnv = (name: string): string => {
    const value = process.env[name];
    if (!value) throw new Error(`Missing required env var: ${name}`);
    return value;
}

const connectCloudinary = async () => {
  try {
    cloudinary.config({
      cloud_name: requiredEnv("CLOUDINARY_CLOUD_NAME"),
      api_key: requiredEnv("CLOUDINARY_API_KEY"),
      api_secret: requiredEnv("CLOUDINARY_API_SECRET"),
    });

    await cloudinary.api.ping();
    console.log("Cloudinary connected successfully")
  } catch (error) {
    console.error("Cloudinary connection failed:", error);
    process.exit(1);
  }
};

export default connectCloudinary;
