import dotenv from "dotenv";

dotenv.config();

const config = {
    PORT: process.env.PORT,

    MONGO_URI: process.env.MONGO_URI,

    ACCESS_TOKEN_SECRET: process.env.ACCESS_TOKEN_SECRET,

    REFRESH_TOKEN_SECRET: process.env.REFRESH_TOKEN_SECRET,

    EMAIL_USER: process.env.EMAIL_USER,

    CLIENT_ID: process.env.CLIENT_ID,

    CLIENT_SECRET: process.env.CLIENT_SECRET,

    GOOGLE_REFRESH_TOKEN:
        process.env.GOOGLE_REFRESH_TOKEN,

    IMAGEKIT_PUBLIC_KEY: process.env.IMAGEKIT_PUBLIC_KEY,

    IMAGEKIT_PRIVATE_KEY: process.env.IMAGEKIT_PRIVATE_KEY,

    IMAGEKIT_URL_ENDPOINT: process.env.IMAGEKIT_URL_ENDPOINT,
};

export default config;