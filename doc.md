# Assignment-10_CAT_0007
 
**Explanation Video:** `B14A10Category0007.mp4`
**Assignment Category:** 07
 
## Assignment 10 Requirement
 
Dear Candidates,
 
We are pleased to inform you that you have successfully passed the first round of the selection process!! 🎉 Your application and skills have impressed us, and we are excited to move forward with you in the next stages. This project is designed to assess your technical skills, creativity, and problem-solving abilities. It will help us understand how you approach real-world challenges and your ability to deliver high-quality solutions.
 
**Project Name:** GreenBasket – Smart Grocery Marketplace & Delivery System
 
---
 
## Table of Contents
 
1. [Project Overview](#project-overview-and-discussion)
2. [Marking and Deployment Rules](#ensure-the-following-things-to-get-100-marks-no-marks-will-contain)
3. [Layout and Page Structure](#layout--page-structure)
4. [Authentication System](#authentication-system)
5. [Dashboard Layout](#dashboard-layout)
6. [AI Integration](#ai-integration-mandatory)
7. [Additional Requirements](#additional-requirements)
8. [Challenge Requirements](#challenge-requirement-guideline)
9. [Optional Features](#optional-requirement-guideline-bonus-only--no-marks)
10. [UI Design Requirements](#ui-design-requirements)
11. [What to Submit](#what-to-submit)
 
---
 
## Project Overview and Discussion
 
### What is GreenBasket?
 
GreenBasket is an online grocery ordering and delivery platform that connects customers with grocery stores. Customers can browse grocery products, search for their preferred items, add products to their shopping carts, place orders, make payments, and receive groceries at their preferred delivery addresses. The platform also provides Store Managers with tools to manage products, inventory, and customer orders, while administrators can manage stores, categories, users, and overall platform activities.
 
### Why should we develop this project?
 
Managing grocery shopping manually can be time-consuming for customers and difficult for grocery store owners. Customers often face difficulties finding products, comparing prices, checking availability, and arranging home delivery. Similarly, grocery stores need an organized system to manage products, inventory, customer orders, and sales. GreenBasket aims to solve these problems by providing a centralized platform where customers can conveniently order groceries and store managers can efficiently manage their daily operations.
 
### How does the system work?
 
1. Customers register and log in to the platform.
2. Customers explore available grocery stores and browse their products.
3. Customers search for products and add their preferred items to the shopping cart.
4. Customers proceed to checkout and provide their delivery information.
5. The system calculates the subtotal, discount, delivery charge, and final payable amount.
6. Customers select Cash on Delivery or complete payment through SSLCommerz.
7. Once an order is successfully placed, the selected Store Manager receives the order.
8. Store Managers confirm orders, prepare products, and update delivery statuses.
9. Customers can track their orders and view their order history.
10. Administrators monitor stores, customers, products, orders, and payment transactions.
 
---
 
## Ensure the Following Things to Get 100% Marks (No Marks Will Contain)
 
- Include at least **20 meaningful commits on the client side** and **12 meaningful commits on the server side** with descriptive commit messages.
- Include a README file with the project name, purpose, live URL, key features, and npm packages used.
- Secure frontend configuration keys using environment variables.
- Secure your MongoDB credentials using environment variables.
- Create a professional design with appropriate color contrast, alignment, spacing, and typography.
- Ensure your website is fully responsive.
- **If your project is found to be similar to any previous module, conceptual project, or assignment, you will receive 0** and may miss the chance for any upcoming rewards.
 
## Deployment Guideline
 
**If your deployment is not working properly, you will receive 0** and may miss the chance for upcoming rewards.
 
- Ensure your server works perfectly in production without CORS, 404, or 504 errors.
- Ensure your live website loads properly without errors.
- Ensure pages do not throw errors when reloading from any route.
- Logged-in users must not be redirected to the login page when reloading private routes.
- Ensure all API endpoints work correctly in production.
- Ensure payment callbacks and redirects work correctly on the deployed website.
- Never expose secret keys, database credentials, or private API tokens on the client side.
 
---
 
## Layout & Page Structure
 
### 1. Main Website Layout
 
The main website must include the following:
 
#### Navbar
 
- GreenBasket logo and brand name.
- Before login, show Home, Shop, Login, and Register in the navbar.
- After login, show Home, Shop, Dashboard (based on user role), and a profile dropdown with logout functionality.
- Cart icon with a dynamic product count.
 
#### Footer
 
Implement a modern, professional, and fully responsive footer for all public-facing pages. Use your own design ideas while maintaining consistency with the website's theme.
 
### Home Page
 
The home page must provide a professional introduction to GreenBasket and explain how the grocery ordering service works.
 
#### Hero Section
 
Create a responsive hero section with **3 grocery-themed sliders**, each featuring a heading, short description, Shop Now button, and smooth animations.
 
#### Featured Products (Dynamic)
 
Display grocery products dynamically in responsive product cards, including images, names, store name, categories, units, prices, discounts, availability, and an Add to Cart button.
 
#### Special Offers
 
Display products with active discounts.
 
- Show the product image.
- Display the original and discounted prices.
- Display discount information.
- Include a Shop Now button.
 
#### Why Choose GreenBasket?
 
Highlight the platform's key benefits:
 
- Fresh and Quality Products.
- Affordable Prices.
- Fast Home Delivery.
- Secure Payment System.
 
#### 5. Additional Sections
 
Include at least two additional sections.
 
#### 6. Animation Requirements
 
- Implement animations using Framer Motion / Motion.
- Add smooth transitions when sections enter the viewport.
- Include subtle hover animations on product cards and buttons.
- Avoid excessive animations that negatively affect usability.
 
### Shop Page
 
- Display all available grocery products dynamically from the backend in responsive product cards.
- Include a category filter to help users find products easily.
- Each product card should show the product image, name, category, unit, price, discount, and availability.
- Add a View Details button to open the selected product's details page.
 
### Product Details Page
 
- Display complete product information, including image, name, category, description, unit, regular price, discounted price, stock availability, and store information.
- Include Add to Cart buttons.
- If the user is logged in, show the Product Details page directly.
- If the user is not logged in, redirect them to the Login page first. After successful login, redirect them to the selected Product Details page.
- Clicking Add to Cart should add the selected product to My Cart and automatically update the cart count displayed on the navbar.
 
---
 
## Authentication System
 
### a. User Login
 
Create a Login page with a form containing the following fields:
 
- Email
- Password
- Forgot Password
- Login Button
 
After successful login, redirect users to their intended route or the appropriate dashboard based on their role. If login fails, display an error message using a toast notification.
 
**Additional Features:**
 
- Provide a Register link to navigate to the Registration page.
- Add a Google Social Login button for authentication.
 
### b. User Registration
 
Create a Registration page with a form containing the following fields:
 
- Name
- Email
- Photo URL
- Password
- Role Selection (Store Manager / Normal User)
- Register Button
 
After successful registration, redirect users to the Login page. If registration fails, display an error message using a toast notification.
 
**Password Validation:**
 
- Must contain at least one uppercase letter.
- Must contain at least one lowercase letter.
- Must be at least 6 characters long.
- Display validation errors in the form.
- Prevent registration if the password does not meet the requirements.
 
**Additional Features:**
 
- Provide a Login link for existing users.
- Add a Google Social Login button.
- Allow users to register as either a Store Manager or a Normal User.
 
---
 
## Dashboard Layout
 
All dashboards must be functional and connected to the backend. Static or hardcoded dashboard statistics will not be accepted as a replacement for actual API data.
 
### 1. Admin Dashboard
 
The administrator will have complete control over the GreenBasket platform.
 
#### A. Admin Overview
 
Display the following statistics using dynamic data:
 
- Total Customers.
- Total Store Managers.
- Total Stores.
- Total Products.
- Total Orders.
- Pending Orders.
- Delivered Orders.
- Total Revenue from successful payments.
 
#### B. Manage Store Managers
 
- Admin can view all registered Store Managers.
- Admin can activate or deactivate manager accounts.
 
#### C. Manage Transactions
 
- Admin can view all payment transactions.
- Display transaction ID, order number, customer, amount, and payment status.
- Admin can filter transactions by payment status.
 
#### D. Admin Profile
 
- Admin can view and update profile information.
 
### 2. Store Manager Dashboard
 
Store Managers are responsible for managing their assigned grocery stores, products, inventory, and customer orders.
 
> A Store Manager must only be able to access information belonging to their assigned store.
 
#### A. Store Manager Overview
 
Display dynamic statistics:
 
- Total Products.
- Available Products.
- Low Stock Products.
- Out of Stock Products.
- Total Orders.
- Pending Orders.
- Completed Orders.
- Total Sales.
 
#### B. My Store
 
- Display all products of the assigned store with product details and functional Edit and Delete buttons. Allow Store Managers to update or delete products and refresh the list automatically. Store Managers must only be able to manage products belonging to their assigned store.
 
#### C. Add Products
 
- Store Managers can add new grocery products.
- Upload product images.
- Select a grocery category.
- Store Name
- Provide product name and description.
- Set product price and unit.
- Set discounted price when applicable.
- Set available stock quantity.
- Add Product Button
 
After successful submission, display a success toast message and save the submitted data to the MongoDB database.
 
#### D. Manage Orders
 
- Store Managers can view incoming orders from their assigned store.
- Display order number, customer name, order date, total amount, payment status, and order status.
- Update order status to Processing. (pending / confirm / cancel / Ready for Delivery / Out for Delivery)
 
#### E. Manager Profile
 
- View and update personal information.
 
### 3. Customer Dashboard
 
Customers can manage their grocery shopping, place orders, and track deliveries.
 
#### A. Customer Overview
 
Display dynamic statistics:
 
- Total Orders.
- Pending Orders.
- Completed Orders.
- Cancelled Orders.
- Recent Orders.
 
Display a summary of recent orders and their current statuses.
 
#### B. My Cart
 
Customers must be able to:
 
- Display all cart products with product image, name, store name, price, and quantity.
- Include Increase (+) and Decrease (−) buttons to update product quantities and automatically recalculate the price.
- Add a Remove button to remove products from the cart.
- Show a cart summary with total quantity and total price.
- Include a Proceed to Checkout button to continue to the checkout page.
 
#### C. Checkout
 
- Before proceeding to checkout, customers must fill out a Delivery Address Form.
- Collect delivery information, including:
  - Customer Name
  - Contact Number
  - Delivery Address
- After submitting the delivery address, customers can proceed to the Checkout.
 
**Payment Integration Requirements:**
 
- Configure SSLCommerz / Stripe as the secure payment gateway.
- Handle `/success`, `/fail`, and `/cancel` payment callback routes.
- Store transaction ID, payment status (Paid/Unpaid), and time in MongoDB.
- Update the order and payment status according to the payment result.
- Clear the cart after successful order placement.
 
#### D. My Orders
 
- Customers can view all their orders.
- Display order number, store name, order date, total amount, payment status, and order status.
- Cancel orders.
 
#### E. Profile Management
 
- View and update personal information.
 
---
 
## AI Integration (Mandatory)
 
Implement an AI-powered Grocery Shopping Assistant using **Google Gemini API**. The AI assistant should help customers with grocery-related questions and shopping recommendations.
 
### AI Grocery Assistant Requirements
 
- Implement an AI chatbot with a user-friendly interface.
- Allow customers to ask grocery-related questions.
- Suggest grocery products based on customer requirements.
- Recommend alternative products when an item is unavailable.
- Suggest grocery items for weekly shopping lists.
- Provide meal-based grocery suggestions.
- Help customers understand product units and quantities.
- Answer general grocery-related questions.
- Suggest relevant products from the available product catalogue.
 
### AI Integration Guidelines
 
- Generate a Gemini API key using Google AI Studio and configure it securely on the backend.
- Create an AI API endpoint with suitable system prompts.
- Build a frontend AI assistant and connect it to the backend.
- Display loading indicators and handle API errors and usage limits.
 
---
 
## Additional Requirements
 
### 1. Loading Page / Loading State
 
- Implement a professional loading screen for initial website loading.
- Display skeleton loaders while fetching product and dashboard information.
- Display loading indicators during form submissions and checkout.
 
### 2. Error Page
 
- Create a custom 404 page for invalid routes.
- Create a user-friendly error page for unexpected application errors.
- Display meaningful messages when API requests fail.
- Provide navigation back to the homepage or dashboard.
 
### 3. Empty States
 
Display meaningful messages when:
 
- No products are available.
- The shopping cart is empty.
- No orders have been placed.
- No search results are found.
- No payment transactions are available.
 
---
 
## Challenge Requirement Guideline
 
- **Challenge 1: Authentication and Role-Based Authorization.** Implement authentication using BetterAuth or Custom JWT.
- **Challenge 2: Advanced Product Search and Filtering.** Implement advanced product search and filtering functionality.
- **Challenge 3: MongoDB Aggregation for Dashboard Analytics.** Use MongoDB aggregation pipelines to generate dashboard statistics.
- **Challenge 4: Pagination.** Implement pagination on the Shop page to navigate through available products.
 
---
 
## Optional Requirement Guideline (Bonus Only – No Marks)
 
The following features are completely optional. They carry no marks and are not part of the mandatory or challenge requirements. Students who want to go beyond the assignment may implement any of these features as additional improvements.
 
### 1. Wishlist
 
- Allow customers to save their favorite grocery products.
- Display saved products on a dedicated wishlist page.
- Allow customers to add wishlist products to their cart.
 
### 2. Coupon and Discount System
 
- Allow Admin to create discount coupons.
- Customers can apply valid coupons during checkout.
- Validate coupon expiration and usage limits.
- Calculate discounts on the backend.
 
### 3. Product Reviews and Ratings
 
- Allow customers to review purchased products.
- Allow customers to provide ratings.
- Display average product ratings.
- Only customers who have purchased a product can review it.
 
---
 
## UI Design Requirements
 
**Unique Design:** First, decide what kind of website you want to make. Then, search online or check out websites like ThemeForest to get ideas for the design. But remember, your website idea shouldn't be similar to any projects you've done before or to any examples in our modules or conceptual sessions.
 
★ You can also look for free resources on blogs to help with your website.
 
1. Keep the main heading style (font, size, color) consistent across all sections.
2. Keep paragraph spacing balanced and text easily readable.
3. Maintain uniform image sizes and spacing.
4. Use the same button style as on the home page.
5. Ensure good spacing and proper alignment.
6. Navbar: keep the heading/logo the same style and size as on the home page.
7. Use a grid layout with equal image sizes.
8. Keep all cards equal height and width (especially in services, projects, or products sections).
9. Use the new X logo instead of the old Twitter bird to match the latest rebrand.
10. Responsiveness: make it responsive for all devices, including mobile, tablet, and desktop views.
 
### Dashboard UI Requirements
 
- Responsive design for mobile and tablet screens
- Consistent color theme
- Full-width dashboard
- Charts and graphs for quick data visualization
- User profile section
 
---
 
## What to Submit
 
### Admin Credentials
 
- **Admin Email:**
- **Admin Password:**
 
### Store Manager Credentials
 
- **Store Manager Email:**
- **Store Manager Password:**
 
### Project Links
 
- **Live Site Link:**
- **GitHub Repository (Server):**
- **GitHub Repository (Client):**
 