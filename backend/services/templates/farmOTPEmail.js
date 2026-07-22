const farmOTPEmail = (username, otp) => {
    return `
<!DOCTYPE html>
<html>

<head>
<meta charset="UTF-8">

<style>

body{
background:#f4f7fb;
font-family:Arial,sans-serif;
margin:0;
padding:30px;
}

.container{

max-width:600px;
margin:auto;
background:white;
border-radius:18px;
overflow:hidden;
box-shadow:0 10px 35px rgba(0,0,0,.08);

}

.header{

background:linear-gradient(135deg,#16a34a,#22c55e);

padding:35px;

text-align:center;

color:white;

}

.logo{

font-size:32px;

font-weight:bold;

}

.content{

padding:35px;

color:#444;

}

.otp{

margin:30px auto;

background:#ecfdf5;

border:2px dashed #22c55e;

width:220px;

text-align:center;

padding:18px;

font-size:38px;

font-weight:bold;

letter-spacing:10px;

border-radius:15px;

color:#15803d;

}

.note{

background:#fefce8;

padding:18px;

border-left:5px solid orange;

margin-top:25px;

border-radius:8px;

font-size:15px;

}

.footer{

padding:25px;

text-align:center;

font-size:13px;

color:#777;

border-top:1px solid #eee;

}

</style>

</head>

<body>

<div class="container">

<div class="header">

<div class="logo">

🌱 SmartFarm AI

</div>

<p>

Secure Farm Registration

</p>

</div>

<div class="content">

<h2>

Hello ${username},

</h2>

<p>

You're just one step away from registering your farm.

</p>

<p>

Please use the following One-Time Password (OTP) to verify your email.

</p>

<div class="otp">

${otp}

</div>

<p>

This OTP is valid for

<strong>

5 Minutes

</strong>

only.

</p>

<div class="note">

<b>

Security Tip

</b>

<br><br>

Never share this OTP with anyone.

SmartFarm AI will never ask for your OTP over phone or email.

</div>

</div>

<div class="footer">

© ${new Date().getFullYear()}

SmartFarm AI

<br>

AI Powered Agriculture Platform

</div>

</div>

</body>

</html>

`;
};

export default farmOTPEmail;