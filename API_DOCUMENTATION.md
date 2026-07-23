# Dockyfy AI API Documentation

Base URL

http://localhost:5000/api

---

# Authentication

## Register User

POST

/api/auth/register

Request

```json
{
    "username":"Attar",
    "email":"attar@gmail.com",
    "phone":"9876543210",
    "password":"12345678"
}
```

Response

```json
{
    "success":true,
    "message":"Registration successful"
}
```

---

## Login

POST

/api/auth/login

```json
{
    "email":"attar@gmail.com",
    "password":"12345678"
}
```

Returns

```
Access Token
User Information
```

---

## Logout

POST

/api/auth/logout

---

## Get Profile

GET

/api/auth/profile

Authorization

Bearer Token Required

---

# Farm Module

---

## Send OTP

POST

/ farm/sendFarmOTP

Authorization

Bearer Token

Body

None

Returns

```json
{
    "success":true,
    "message":"OTP sent successfully."
}
```

---

## Verify OTP & Create Farm

POST

/farm/verifyFarmOTP

```json
{
    "otp":"123456",
    "farmName":"Attar Farm",
    "crop":"Wheat",
    "state":"Maharashtra",
    "district":"Beed",
    "village":"Majalgaon",
    "area":10,
    "areaUnit":"acre",
    "soilType":"Black",
    "irrigationType":"Rain-fed",
    "latitude":19.12,
    "longitude":75.44
}
```

---

## Get Farm

GET

/farm/getMyFarm

---

## Update Farm

PUT

/farm/updateFarm

Same body as Create Farm

---

## Delete Farm

DELETE

/farm/deleteFarm

---

# Upcoming APIs

Disease Detection

Weather

Market Prices

AI Assistant

Analytics

Admin

Notifications

Reports
