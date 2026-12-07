# Glam by Goodie website

A responsive React + Vite beauty salon website.

## Run locally
1. Install Node.js (LTS): https://nodejs.org/
2. Open this project folder in a terminal.
3. Run `npm install`
4. Run `npm run dev`
5. Open the local URL printed by Vite.

## Build for production
Run `npm run build`. Vite creates the production website in `dist`.

## Deploy to Vercel
1. Push this project to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Vercel should detect Vite automatically.
4. Use Build Command `npm run build` and Output Directory `dist`.
5. Click Deploy.

## Edit business details
Open `src/App.jsx` and edit:
- `WHATSAPP_NUMBER` (must be international format without +; Nigeria 234...)
- `PHONE_DISPLAY`
- `EMAIL`
- `ADDRESS`
- The `services` array to edit service names, descriptions and sample prices.

## Booking behaviour
The form validates required fields and opens WhatsApp with a prefilled booking request. The customer must press Send in WhatsApp. This starter does not save bookings to a database or automatically block unavailable times. Add a booking backend/database if you need automatic appointment management.

## Before publishing
- Replace sample prices with your actual prices.
- Replace sample testimonials with real customer reviews or remove them.
- Confirm that all salon photos are suitable and that you have permission to use any photos you upload.
- Add your actual opening hours and social media links.
