# Ankita Tyagi Face Yoga Website
Responsive website for Ankita Tyagi with:
- A landing page modeled on the `glowwithpriya.com` structure
- Contact form for query/feedback/complaint submissions
- Razorpay payment checkout for program purchases
- Post-payment buyer confirmation email + admin purchase notification

## Tech stack
- Next.js (App Router, TypeScript)
- Tailwind CSS
- Razorpay
- Nodemailer (SMTP/Gmail App Password)

## Local setup
1. Install dependencies:
```bash
npm install
```
2. Copy environment template:
```bash
cp .env.example .env.local
```
3. Fill `.env.local` values for Razorpay and SMTP.
4. Start development server:
```bash
npm run dev
```
5. Open `http://localhost:3000`.

## Required environment variables
- `RAZORPAY_KEY_ID`
- `RAZORPAY_KEY_SECRET`
- `SMTP_USER`
- `SMTP_PASS`

Recommended additional variables:
- `BUSINESS_EMAIL` (defaults to `rstrittik93@gmail.com`)
- `EMAIL_FROM`
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`
- `NEXT_PUBLIC_BASE_URL`
- `NEXT_PUBLIC_RAZORPAY_KEY_ID` (kept for flexibility; checkout currently uses server-returned key)

## Payment and email flow
1. User enters buyer details and clicks **Buy Now** on a program.
2. App calls `POST /api/payment/create-order` to create Razorpay order.
3. Razorpay Checkout opens and user completes payment.
4. App calls `POST /api/payment/verify` for signature verification.
5. On verified payment:
   - Buyer receives confirmation email
   - Business/admin copy is sent to `BUSINESS_EMAIL`

## Contact form flow
1. User submits contact form on `/contact`.
2. App calls `POST /api/contact`.
3. Backend sends:
   - Message notification to `BUSINESS_EMAIL`
   - Auto-acknowledgement email to the user

## Production notes
- Use Razorpay test keys for staging and live keys in production.
- For Gmail SMTP, create and use an **App Password** (not your normal account password).
- Configure proper domain and HTTPS before going live.
