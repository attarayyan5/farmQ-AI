import nodemailer from "nodemailer";
import config from "../config/config.js";

const transporter = nodemailer.createTransport({

service:"gmail",

auth:{

type:"OAuth2",

user:config.EMAIL_USER,

clientId:config.CLIENT_ID,

clientSecret:config.CLIENT_SECRET,

refreshToken:config.GOOGLE_REFRESH_TOKEN

}

});

transporter.verify()
.then(()=>{

console.log("✅ Email Server Connected");

})
.catch((err)=>{

console.log("❌ Email Server Error");

console.log(err);

});

const sendEmail=async({

to,

subject,

html,

})=>{

await transporter.sendMail({

from:`"🌱 SmartFarm AI" <${config.EMAIL_USER}>`,

to,

subject,

html,

});

};

export default sendEmail;