const welcomeEmail = (user) => {

    return `
<!DOCTYPE html>

<html>

<head>

<meta charset="UTF-8">

<title>Welcome</title>

</head>

<body style="margin:0;padding:0;background:#f5f7fa;font-family:Arial,Helvetica,sans-serif;">

<table width="100%" bgcolor="#f5f7fa" cellpadding="40">

<tr>

<td align="center">

<table
width="650"
cellpadding="0"
cellspacing="0"
style="
background:#ffffff;
border-radius:18px;
overflow:hidden;
box-shadow:0 10px 40px rgba(0,0,0,.08);
">

<tr>

<td
align="center"
style="
padding:45px;
background:linear-gradient(135deg,#16a34a,#22c55e);
color:white;
">

<h1 style="margin:0;font-size:42px;">
🌾
</h1>

<h2 style="margin:10px 0 0;">
Welcome to SmartFarm AI
</h2>

<p style="margin-top:10px;">
Artificial Intelligence for Farmers
</p>

</td>

</tr>

<tr>

<td style="padding:45px;">

<h2 style="color:#111827;">

Hello ${user.username} 👋

</h2>

<p
style="
color:#4b5563;
line-height:30px;
font-size:16px;
">

Thank you for registering with

<b>SmartFarm AI</b>.

Your account has been successfully created.

</p>

<table
width="100%"
style="
margin:30px 0;
background:#f9fafb;
border-radius:10px;
padding:20px;
"
>

<tr>

<td><b>Name</b></td>

<td>${user.username}</td>

</tr>

<tr>

<td><b>Email</b></td>

<td>${user.email}</td>

</tr>

<tr>

<td><b>Phone</b></td>

<td>${user.phone}</td>

</tr>

<tr>

<td><b>Role</b></td>

<td>${user.role}</td>

</tr>

</table>

<h3>
🚀 What can you do?
</h3>

<ul
style="
color:#4b5563;
line-height:35px;
"
>

<li>🌱 Register Farms</li>

<li>📷 Detect Crop Diseases</li>

<li>🌦 Weather Advisory</li>

<li>📈 Mandi Price Prediction</li>

<li>🤖 AI Chat Assistant</li>

<li>📊 Farm Analytics</li>

</ul>

<div
style="
text-align:center;
margin-top:40px;
"
>

<a
href="http://localhost:5173/login"
style="
background:#16a34a;
padding:15px 35px;
border-radius:8px;
text-decoration:none;
color:white;
font-weight:bold;
display:inline-block;
"
>

Login Now

</a>

</div>

<hr
style="
margin:45px 0;
border:none;
border-top:1px solid #e5e7eb;
"
>

<p
style="
color:#6b7280;
text-align:center;
line-height:28px;
"
>

Need Help?

<br>

Reply to this email anytime.

</p>

</td>

</tr>

<tr>

<td
align="center"
style="
background:#f3f4f6;
padding:30px;
color:#6b7280;
font-size:14px;
"
>

<b>SmartFarm AI</b>

<br>

Empowering Agriculture using Artificial Intelligence 🌾

<br><br>

© ${new Date().getFullYear()} SmartFarm AI

</td>

</tr>

</table>

</td>

</tr>

</table>

</body>

</html>
`;

};

export default welcomeEmail;