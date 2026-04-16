# Mini Laundry Order Management System

## Setup Instructions

1. Clone the repository.
2. Run `npm install`.
3. Start the server using `node server.js`.
4. Open `http://localhost:3000` in your browser.

## Features Implemented

- **Order Creation:** Add customer details and garments.
- **Auto-Billing:** Prices are calculated automatically based on garment type.
- **Status Tracking:** Update orders from RECEIVED to DELIVERED.
- **Live Dashboard:** Real-time revenue and order count tracking.
- **Search/Filter:** Backend logic supports filtering by status and customer.

## AI Usage Report

- **Tools Used:** Gemini / ChatGPT.
- **Prompts used:** - "Scaffold a Node.js Express API for laundry management."
  - "Create a vanilla JS frontend to interact with these endpoints."
- **AI Improvements:** - AI initially didn't include status validation; I manually added an array check to prevent invalid status updates.
  - I improved the UI styling to make the dashboard more prominent.

## Tradeoffs & Future Improvements

- **Storage:** Currently using In-Memory storage for speed; would move to MongoDB for production.
- **Auth:** Skipped authentication to focus on core logic within the time limit.
