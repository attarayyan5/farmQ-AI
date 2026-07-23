const farmUpdatedEmail = (user, farm) => {
return `
<!DOCTYPE html>

<html>

<head>
<meta charset="UTF-8">
<title>Farm Updated</title>
</head>

<body style="margin:0;background:#f5f7fa;font-family:Arial;">

<table width="100%" cellpadding="40">

<tr>

<td align="center">

<table width="650"
style="background:white;border-radius:18px;overflow:hidden;box-shadow:0 10px 40px rgba(0,0,0,.08);">

<tr>

<td align="center"
style="padding:40px;background:#0f766e;color:white;">

<h1>✏️</h1>

<h2>Farm Details Updated</h2>

</td>

</tr>

<tr>

<td style="padding:40px;">

<h2>Hello ${user.username},</h2>

<p style="line-height:30px;color:#4b5563;">

Your farm information has been successfully updated.

</p>

<table width="100%"
style="background:#f9fafb;padding:20px;border-radius:10px;">

<tr><td><b>Farm</b></td><td>${farm.farmName}</td></tr>
<tr><td><b>Crop</b></td><td>${farm.crop}</td></tr>
<tr><td><b>Area</b></td><td>${farm.area} ${farm.areaUnit}</td></tr>
<tr><td><b>Location</b></td><td>${farm.village}, ${farm.district}</td></tr>

</table>

<p style="margin-top:30px;color:#4b5563;">

If you didn't make these changes, please contact our support immediately.

</p>

<div style="text-align:center;margin-top:35px;">

<a href="http://localhost:5173/myFarm"

style="background:#0f766e;color:white;padding:14px 35px;border-radius:8px;text-decoration:none;">

View Farm

</a>

</div>

</td>

</tr>

<tr>

<td align="center"
style="padding:30px;background:#f3f4f6;">

<b>SmartFarm AI</b>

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

export default farmUpdatedEmail;