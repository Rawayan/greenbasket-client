
# GreenBasket — Smart Grocery Marketplace & Delivery System

GreenBasket is a smart grocery marketplace and delivery platform built with React, Vite, Node.js, Express, MongoDB and Stripe.

## Live Links

- Live Website: https://greenbasket-client-bice.vercel.app
- Backend API: https://greenbasket-server-two.vercel.app

## Problems This Project Solves

- Grocery shopping takes time and travel. GreenBasket lets customers order groceries online and get them delivered to their door.
- Customers often cannot compare prices, check stock, or find products across many stores. GreenBasket puts products from multiple stores in one place.
- Store owners struggle to track inventory and orders. The manager dashboard gives them tools to manage products, stock, and incoming orders.
- Manual order and payment tracking is slow and error-prone. GreenBasket handles orders, payments, and status updates in one system.
- Customers need help choosing products. The AI Grocery Assistant gives recommendations, alternatives, and shopping lists.
- Administrators need a clear view of the whole platform. The admin dashboard shows users, stores, products, orders, and revenue.

## Main Features

### Customer
- Registration and login
- Google authentication
- Product browsing, searching and filtering
- Product details and stock availability
- Shopping cart and checkout
- Stripe Checkout payment
- Order history and cancellation
- Customer profile and avatar management
- AI Grocery Assistant

### AI Grocery Assistant
- Grocery-related chat
- Product recommendations
- Product alternatives
- Weekly shopping list generation
- Meal grocery suggestions

### Store Manager
- Manager dashboard
- Assigned store management
- Product management
- Inventory management
- Incoming order management
- Order status updates

### Admin
- Admin dashboard
- User management
- Store management
- Category management
- Product management
- Order management
- Payment management
- Dashboard analytics

## Technology Stack

### Frontend
- React
- Vite
- JavaScript
- Tailwind CSS v4
- React Router
- Axios
- React Hook Form
- Zod
- Lucide React
- Recharts
- React Hot Toast
- Motion

### Backend
- Node.js
- Express
- MongoDB
- Mongoose
- JWT Authentication
- Google Identity Services
- Stripe
- Cloudinary
- Google Gemini API

## Frontend Setup

Requirements:
- Node.js 22.12 or newer
- npm

Install dependencies:

```bash
npm install
```

Create a `.env` file using `.env.example`.

Configure:

```dotenv
VITE_API_URL=http://localhost:5000/api/v1
VITE_GOOGLE_CLIENT_ID=
VITE_CLOUDINARY_CLOUD_NAME=
VITE_CLOUDINARY_UPLOAD_PRESET=
```

Start the development server:

```bash
npm run dev
```

Create production build:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

## Backend Setup

The backend is maintained in the separate `server` repository.

Configure the backend API URL through `VITE_API_URL`.

## Deployment

Recommended deployment arrangement:

- Frontend: Vercel
- Backend: Render
- Database: MongoDB Atlas
- Product images: Cloudinary
- Payments: Stripe
- AI: Google Gemini API

### Vercel

1. Import the client repository.
2. Select the project root as the Root Directory.
3. Set the build command to `npm run build`.
4. Set the output directory to `dist`.
5. Configure `VITE_API_URL`.
6. Configure Google and Cloudinary public environment variables if enabled.
7. Deploy.

The included `vercel.json` handles React Router page refreshes.

## Security

- Never commit `.env` files.
- Never expose backend API secrets in frontend variables.
- Keep Stripe secret keys and webhook secrets on the backend.
- Keep the Gemini API key on the backend.
- Use HTTPS for production.
- Configure production CORS origins.

## Project Structure

```text
client/
├── public/
├── src/
│   ├── components/
│   ├── contexts/
│   ├── pages/
│   ├── routes/
│   ├── services/
│   └── utils/
├── .env.example
├── vercel.json
└── package.json
```

## License

Academic project — Assignment 10.
