# Airbnb Clone (Full Stack) — SapphireIQ Student Project

This starter structure follows the 9-page SapphireIQ project guide.

## Confirmed stack
- Frontend: React
- Backend: Node.js + Express
- Database: MongoDB with Mongoose
- Authentication: JWT
- API integration: Axios (or Fetch; Axios selected for this project)
- Styling: Responsive CSS
- Maps: Maps API
- Booking: Date-picker library + Booking API
- Deployment: Render / Vercel / Netlify (platform to be selected)

## Five required modules
1. Backend Foundation — data models for listings, bookings and reviews; CRUD APIs; JWT authentication middleware; protected write routes.
2. Frontend: Listings & Search — live listing grid; search and filters; loading and empty states; responsive layout.
3. Booking Flow End-to-End — connect booking UI to availability logic; validate dates; prevent overlapping bookings; confirm bookings without conflicts.
4. Maps, Reviews & Host Dashboard — map view; reviews for completed stays; average-rating aggregation; host listing management; role-based host/guest UI.
5. Deployment & Polish — deploy frontend and backend; separate development/production configuration; image optimization; performance and UX polish.

## Project structure
- `backend/` contains the Express API, Mongoose models, routes and authentication middleware.
- `frontend/` is reserved for the React application.
- `docs/` contains the requirements checklist.

## Important
This is a starter scaffold, not a completed application. Implement and test each module in the order above. Do not commit real secrets, API keys, database credentials, or `.env` files to GitHub.
