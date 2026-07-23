const farmCreatedEmail = (user, farm) => {
    return `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>Farm Registered</title>
</head>

<body style="margin:0;padding:0;background:#f5f7fa;font-family:Arial,Helvetica,sans-serif;">

<table width="100%" bgcolor="#f5f7fa" cellpadding="40">
<tr>
<td align="center">

<table width="650" cellpadding="0" cellspacing="0"
style="background:#fff;border-radius:18px;overflow:hidden;box-shadow:0 10px 40px rgba(0,0,0,.08);">

<tr>

<td align="center"
style="padding:45px;background:linear-gradient(135deg,#16a34a,#22c55e);color:white;">

<h1 style="font-size:45px;margin:0;">🌾</h1>

<h2 style="margin-top:10px;">
Farm Registered Successfully
</h2>

<p>Your SmartFarm AI account just became smarter.</p>

</td>

</tr>

<tr>

<td style="padding:40px;">

<h2>Hello ${user.username} 👋</h2>

<p style="line-height:30px;color:#4b5563;">

Congratulations! Your farm has been successfully registered on
<b>SmartFarm AI</b>.

</p>

<table width="100%" style="background:#f9fafb;padding:20px;border-radius:10px;margin:25px 0;">

<tr><td><b>Farm Name</b></td><td>${farm.farmName}</td></tr>
<tr><td><b>Crop</b></td><td>${farm.crop}</td></tr>
<tr><td><b>Location</b></td><td>${farm.village}, ${farm.district}, ${farm.state}</td></tr>
<tr><td><b>Area</b></td><td>${farm.area} ${farm.areaUnit}</td></tr>
<tr><td><b>Soil</b></td><td>${farm.soilType}</td></tr>
<tr><td><b>Irrigation</b></td><td>${farm.irrigationType}</td></tr>

</table>

<div style="text-align:center;margin-top:35px;">

<a href="http://localhost:5173/myFarm"

style="background:#16a34a;padding:14px 35px;color:white;border-radius:8px;text-decoration:none;font-weight:bold;">

View Farm

</a>

</div>

<hr style="margin:40px 0;border:none;border-top:1px solid #eee;">

<p style="text-align:center;color:#6b7280;">
Happy Farming 🌱
</p>

</td>

</tr>

<tr>

<td align="center"
style="padding:30px;background:#f3f4f6;color:#6b7280;">

<b>SmartFarm AI</b><br>
Empowering Agriculture with AI 🌾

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

export default farmCreatedEmail;