const farmDeletedEmail = (user, farmName) => {

return `
<!DOCTYPE html>

<html>

<head>

<meta charset="UTF-8">

<title>Farm Deleted</title>

</head>

<body style="margin:0;background:#f5f7fa;font-family:Arial;">

<table width="100%" cellpadding="40">

<tr>

<td align="center">

<table width="650"

style="background:white;border-radius:18px;overflow:hidden;box-shadow:0 10px 40px rgba(0,0,0,.08);">

<tr>

<td align="center"

style="padding:40px;background:#dc2626;color:white;">

<h1>🗑️</h1>

<h2>Farm Deleted Successfully</h2>

</td>

</tr>

<tr>

<td style="padding:40px;">

<h2>Hello ${user.username},</h2>

<p style="line-height:30px;color:#4b5563;">

Your farm

<b>${farmName}</b>

has been permanently removed from your SmartFarm AI account.

</p>

<div style="margin:30px 0;background:#fef2f2;border-left:5px solid #dc2626;padding:18px;">

<b>Deleted Farm</b><br><br>

🌾 ${farmName}

</div>

<p style="line-height:28px;color:#4b5563;">

If this action wasn't performed by you, please contact SmartFarm AI support immediately.

</p>

<div style="text-align:center;margin-top:35px;">

<a href="http://localhost:5173/dashboard"

style="background:#dc2626;color:white;padding:14px 35px;border-radius:8px;text-decoration:none;">

Go to Dashboard

</a>

</div>

</td>

</tr>

<tr>

<td align="center"

style="padding:30px;background:#f3f4f6;">

<b>SmartFarm AI</b><br>

AI Powered Agriculture 🌾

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

export default farmDeletedEmail;