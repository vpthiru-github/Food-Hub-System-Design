# Environment Variables Guide

## Backend Environment Variables (.env)

### Required Variables

```env
# Application Port
PORT=5000

# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/food-delivery

# JWT Secret Key
JWT_SECRET=your_jwt_secret_key_here_change_in_production

# Environment
NODE_ENV=development
```

### Optional Variables

```env
# Logging
LOG_LEVEL=info

# CORS
CORS_ORIGIN=http://localhost:3000

# Email Service (for future use)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_password

# Payment Gateway (for future use)
STRIPE_API_KEY=your_stripe_key
RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_KEY_SECRET=your_razorpay_secret
```

### Production Settings

```env
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/food-delivery
JWT_SECRET=generate_a_strong_random_key_here
NODE_ENV=production
CORS_ORIGIN=https://yourdomain.com
```

---

## Frontend Environment Variables (.env)

### Development

```env
REACT_APP_API_URL=http://localhost:5000/api
```

### Production

```env
REACT_APP_API_URL=https://api.yourdomain.com/api
```

---

## How to Set Environment Variables

### Method 1: .env File

1. Create `.env` file in the root directory
2. Add variables in `KEY=VALUE` format
3. File is automatically loaded on startup

### Method 2: Command Line

#### Linux/Mac
```bash
export PORT=5000
export MONGODB_URI=mongodb://localhost:27017/food-delivery
npm start
```

#### Windows (Command Prompt)
```cmd
set PORT=5000
set MONGODB_URI=mongodb://localhost:27017/food-delivery
npm start
```

#### Windows (PowerShell)
```powershell
$env:PORT = "5000"
$env:MONGODB_URI = "mongodb://localhost:27017/food-delivery"
npm start
```

### Method 3: Docker

In `docker-compose.yml`:
```yaml
environment:
  PORT: 5000
  MONGODB_URI: mongodb://admin:password@mongodb:27017/food-delivery
  JWT_SECRET: your_jwt_secret_key
```

---

## MongoDB Connection Strings

### Local MongoDB
```
MONGODB_URI=mongodb://localhost:27017/food-delivery
```

### MongoDB Atlas (Cloud)
```
MONGODB_URI=mongodb+srv://username:password@cluster0.mongodb.net/food-delivery?retryWrites=true&w=majority
```

### MongoDB with Authentication
```
MONGODB_URI=mongodb://username:password@localhost:27017/food-delivery?authSource=admin
```

---

## JWT Secret Generation

### Generate Strong Random Key

#### Using OpenSSL (Linux/Mac)
```bash
openssl rand -base64 32
```

#### Using Node.js
```javascript
require('crypto').randomBytes(32).toString('hex')
```

#### Using Python
```python
import secrets
secrets.token_hex(32)
```

#### Using Online Tools
Visit: https://www.random.org/bytes/

---

## Email Configuration (Optional)

For sending confirmation emails, password reset, etc.

### Gmail SMTP
```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
SMTP_FROM=noreply@fooddelivery.com
```

**Note:** For Gmail, you need to generate an [App Password](https://myaccount.google.com/apppasswords)

### SendGrid
```env
SENDGRID_API_KEY=your_sendgrid_api_key
SENDGRID_FROM_EMAIL=noreply@fooddelivery.com
```

### AWS SES
```env
AWS_ACCESS_KEY_ID=your_access_key
AWS_SECRET_ACCESS_KEY=your_secret_key
AWS_REGION=us-east-1
AWS_SES_FROM_EMAIL=noreply@fooddelivery.com
```

---

## Payment Gateway Configuration (Optional)

### Stripe
```env
STRIPE_API_KEY=sk_test_your_stripe_secret_key
STRIPE_PUBLIC_KEY=pk_test_your_stripe_public_key
```

### Razorpay
```env
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

### PayPal
```env
PAYPAL_MODE=sandbox
PAYPAL_CLIENT_ID=your_client_id
PAYPAL_CLIENT_SECRET=your_client_secret
```

---

## AWS S3 Configuration (Optional)

For image uploads to cloud storage:

```env
AWS_ACCESS_KEY_ID=your_access_key
AWS_SECRET_ACCESS_KEY=your_secret_key
AWS_REGION=us-east-1
AWS_S3_BUCKET=your-bucket-name
```

---

## Twilio Configuration (Optional)

For SMS notifications:

```env
TWILIO_ACCOUNT_SID=your_account_sid
TWILIO_AUTH_TOKEN=your_auth_token
TWILIO_PHONE_NUMBER=+1234567890
```

---

## Environment Variable Priority

1. Command line variables (highest priority)
2. `.env.local` file
3. `.env` file
4. System environment variables
5. Default values in code (lowest priority)

---

## Validation

### Check if Variables are Set

#### Node.js
```javascript
if (!process.env.JWT_SECRET) {
  throw new Error('JWT_SECRET environment variable is required');
}
```

#### Frontend
```javascript
if (!process.env.REACT_APP_API_URL) {
  console.warn('REACT_APP_API_URL is not set');
}
```

---

## Security Best Practices

1. **Never commit .env file to Git**
   - Add `.env` to `.gitignore`
   
2. **Use strong JWT_SECRET**
   - Minimum 32 characters
   - Include special characters
   - Unique for each environment

3. **Different keys for different environments**
   ```env
   # .env.development
   MONGODB_URI=mongodb://localhost:27017/food-delivery
   NODE_ENV=development
   
   # .env.production
   MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/food-delivery
   NODE_ENV=production
   ```

4. **Use environment-specific files**
   - `.env.development`
   - `.env.production`
   - `.env.staging`

5. **Rotate secrets regularly**
   - Change JWT_SECRET periodically
   - Update API keys
   - Refresh passwords

6. **Use secure storage**
   - AWS Secrets Manager
   - HashiCorp Vault
   - Azure Key Vault
   - Heroku Config Vars

---

## Troubleshooting

### Variables Not Loading

**Problem:** Environment variables not recognized

**Solution:**
1. Ensure `.env` file is in correct directory
2. Restart the application
3. Check file naming (should be `.env` not `env.txt`)
4. Verify no spaces around `=`: `KEY=value` (correct) not `KEY = value`

### MongoDB Connection Failed

**Problem:** Cannot connect to MongoDB

**Solution:**
1. Verify MongoDB is running: `mongod`
2. Check MONGODB_URI format
3. Verify credentials for Atlas connection
4. Check firewall settings
5. Verify database name is correct

### JWT Errors

**Problem:** JWT token errors or invalid signature

**Solution:**
1. Ensure JWT_SECRET is set
2. Check JWT_SECRET is consistent across restarts
3. Verify token format in requests
4. Check token expiration

---

## Example .env Files

### Complete Development Setup
```env
# Backend
PORT=5000
MONGODB_URI=mongodb://localhost:27017/food-delivery
JWT_SECRET=dev_secret_key_change_in_production_abc123xyz
NODE_ENV=development
LOG_LEVEL=debug
CORS_ORIGIN=http://localhost:3000

# Email (Optional)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=noreply@fooddelivery.com
SMTP_PASS=app_password_here

# Frontend (in separate .env)
REACT_APP_API_URL=http://localhost:5000/api
```

### Complete Production Setup
```env
# Backend
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/food-delivery
JWT_SECRET=production_secret_key_very_long_and_random_string_here
NODE_ENV=production
LOG_LEVEL=error
CORS_ORIGIN=https://fooddelivery.com

# Email
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_USER=apikey
SMTP_PASS=sendgrid_api_key_here

# Payment
STRIPE_API_KEY=sk_live_your_stripe_key

# Frontend
REACT_APP_API_URL=https://api.fooddelivery.com/api
```

---

**Last Updated:** December 2024
