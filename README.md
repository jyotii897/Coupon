# Coupon Engine App

A React Native (Expo) application for browsing, validating, and managing discount coupons. Built for the React Native App Development Intern assignment.

## Setup Instructions

1. Ensure you have Node.js installed.
2. Clone this repository and navigate to the project directory:
   ```bash
   cd coupon-engine
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the Expo development server:
   ```bash
   npm run start
   ```
5. Scan the QR code with the Expo Go app on your physical device, or press `a` to run on an Android emulator, or `i` for an iOS simulator.

## Design Decisions & Architecture Thinking

### 1. Project Structure
The project is structured under the `src` folder to keep the root directory clean and separate configuration from application logic:
- `src/api/` - Simulates a backend API. `mockData.ts` holds the hardcoded JSON, while `couponService.ts` exports asynchronous functions using `setTimeout` to mimic network latency.
- `src/components/` - Holds reusable presentational components like `CouponCard` and `Badge`, adhering to the DRY (Don't Repeat Yourself) principle.
- `src/context/` - `CouponContext` provides a lightweight, built-in global state management solution for tracking "Applied Coupons" during the app session without the overhead of Redux.
- `src/navigation/` - Combines Stack and Bottom Tab navigators using React Navigation for an intuitive user flow.
- `src/screens/` - Contains the main view controllers mapped to navigation routes.
- `src/utils/` - Contains pure functions for validation and formatting.

### 2. Coupon Validation Logic
The coupon validation logic is intentionally separated into `src/utils/validation.ts`. 
**Why separate it?**
- **Testability**: As a pure function that takes `(code, cartTotal, availableCoupons)`, it can be easily unit-tested without rendering any React components.
- **Reusability**: If validation needs to happen in multiple places (e.g., both on the Validator screen and a Checkout screen), the logic is centralized.
- **Separation of Concerns**: The UI components (`CouponValidatorScreen`) only handle user input and displaying results, while the business logic lives in the utility file.

### 3. Server-Side Validation (If a real backend existed)
If a real backend existed, the client-side validation logic would serve primarily as a quick UI check (e.g., format validation, empty fields). The actual validation would be deferred to the server to prevent manipulation:
- The app would send a `POST /api/cart/validate-coupon` request with the `cartId` (or `cartTotal`) and `couponCode`.
- The server would run the business logic (checking expiry, minimum order value, usage limits, user eligibility) and return the computed `discountAmount` and `finalPrice`.
- State handling (loading, error, success) in `CouponValidatorScreen` would be tied to the API response rather than a synchronous local function.

## AI Usage Documentation

This assignment was developed with the assistance of an advanced AI coding assistant (Google DeepMind's Antigravity system). 

### 1. Which AI tools you used
- **Antigravity (Agentic AI)**: Assisted in scaffolding the project, writing boilerplate UI code, and structuring the context and navigation.

### 2. Example prompts used
- *"Initialize an Expo project with TypeScript."*
- *"Build a CouponContext to manage the state of applied coupons across the session."*
- *"Create a CouponValidatorScreen with inputs for the code and cart total, and display the validation result."*

### 3. Where AI helped most
AI was incredibly helpful in rapidly generating standard React Native boilerplate (like setting up `react-navigation` and Tab Navigators) and writing repetitive UI code (like styling `CouponCard` and `CouponDetailScreen`). It allowed the engineering focus to remain on the core architecture and logic.

### 4. What you manually corrected or implemented
The core validation rules and architecture planning were manually orchestrated to ensure they strictly met the assignment's business logic requirements. The logic for handling percentages vs. flat discounts vs. free shipping, and ensuring discounts don't exceed the cart total, was specifically implemented and verified.

### 5. How you validated correctness
- Ran the app through the Expo bundler.
- Tested the "Search" and "Filter" logic on the List screen against the mock data.
- Tested various validation boundary cases in the Validator Screen:
  - Inputting an expired coupon (`EXPIRED50`).
  - Inputting a valid code but a cart total below the minimum threshold.
  - Successfully applying valid codes (`SAVE20`, `FLAT100`, `FREESHIP`).
  - Verifying the "Applied Coupons" screen updates correctly through the Context API.
