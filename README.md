# DonateHope - Donation Website with Razorpay Integration

A complete donation website with modern design and secure payment processing through Razorpay.

## Features

- Responsive design that works on all devices
- Multiple donation causes (Education, Healthcare, Environment)
- Razorpay payment gateway integration
- Custom donation amounts
- Contact form
- Mobile-friendly navigation

## Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (version 14 or higher)
- npm (comes with Node.js)

## Setup Instructions

1. **Install Node.js**:
   - Visit [nodejs.org](https://nodejs.org/)
   - Download and install the LTS version

2. **Get Razorpay API Keys**:
   - Sign up at [razorpay.com](https://razorpay.com/)
   - Go to Dashboard > Settings > API Keys
   - Copy your Test Key ID and Test Key Secret

3. **Configure Environment Variables**:
   - Open the `.env` file
   - Replace the placeholder values with your actual Razorpay keys:
   ```
   RAZORPAY_KEY_ID=your_actual_key_id_here
   RAZORPAY_KEY_SECRET=your_actual_key_secret_here
   ```

4. **Install Dependencies**:
   ```bash
   npm install
   ```

5. **Start the Server**:
   ```bash
   npm start
   ```

6. **Access the Website**:
   Open your browser and go to `http://localhost:3000`

## Project Structure

```
donatehope-website/
├── index.html          # Main HTML file
├── styles.css          # Styling for the website
├── script.js           # Frontend JavaScript with Razorpay integration
├── server.js           # Backend Node.js server
├── package.json        # Project dependencies and scripts
└── .env               # Environment variables (API keys)
```

## How It Works

1. **Frontend**:
   - Modern, responsive design using HTML, CSS, and JavaScript
   - Donation form with amount selection
   - Razorpay checkout integration

2. **Backend**:
   - Node.js server with Express framework
   - Razorpay SDK for payment processing
   - Order creation and payment verification endpoints

3. **Payment Flow**:
   - User selects donation amount and cause
   - Frontend requests order creation from backend
   - Backend creates order via Razorpay API
   - Frontend opens Razorpay checkout with order details
   - User completes payment
   - Razorpay redirects to success handler
   - Frontend verifies payment with backend
   - Backend confirms payment status

## Security Notes

- Never expose your Razorpay Key Secret in frontend code
- Always verify payments on your server
- Use HTTPS in production
- Validate all user inputs

## Customization

You can easily customize:
- Colors: Modify the color values in `styles.css`
- Content: Edit text in `index.html`
- Causes: Update the cause cards in `index.html`
- Payment settings: Adjust options in `script.js` and `server.js`

## Support

For any issues or questions, please check the browser console for errors and ensure all API keys are correctly configured.