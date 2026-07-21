import nodemailer from "nodemailer";
import config from "../config/config.js";

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        type: "OAuth2",
        user: config.EMAIL_USER,
        clientId: config.CLIENT_ID,
        clientSecret: config.CLIENT_SECRET,
        refreshToken: config.GOOGLE_REFRESH_TOKEN,
    },
});

// Verify transporter
transporter.verify((error, success) => {
    if (error) {
        console.log("❌ Email Server Error");
        console.log(error);
    } else {
        console.log("✅ Email Server Connected");
    }
});

export const sendEmail = async ({
    to,
    subject,
    html,
}) => {
    try {
        console.log(`📨 Sending email to ${to}`);

        const info = await transporter.sendMail({
            from: `"🌾 SmartFarm AI" <${config.EMAIL_USER}>`,
            to,
            subject,
            html,
        });

        console.log("✅ Email Sent");
        console.log("Message ID:", info.messageId);

        return info;
    } catch (error) {
        console.log("❌ Email Sending Failed");
        console.log(error.message);

        throw error;
    }
};