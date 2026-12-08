# Rankers Bazar

Rankers Bazar ek online shopping web application project hai. Isme users products browse kar sakte hain, product details dekh sakte hain, account bana sakte hain aur apne cart ko manage kar sakte hain.

> **Note:** Project ka checkout/payment feature abhi implemented nahi hai. “Buy Now” button filhaal sirf message dikhata hai.

## Features

- Products ki listing aur infinite scrolling
- Product details dekhne ka page
- Signup aur signin pages
- Login ke baad cart aur account settings access
- Cart mein quantity badhana/ghatana aur total cost dekhna
- Admin-only product create karne ka page
- Redux Toolkit ke through application state management
- Axios se backend API requests
- React Router ke through page navigation

## Tech Stack

### Frontend
- React
- Vite
- Redux Toolkit
- React Router
- Axios
- Tailwind CSS
- React Hook Form

### Backend
- JSON Server
- `backend/db.json` mein local project data

## Project Structure


Rankers bazar/
├── backend/
│   ├── db.json
│   └── package.json
└── frontend/
    ├── src/
    │   ├── api/          # Axios API configuration
    │   ├── components/   # Reusable UI components
    │   ├── pages/        # Products, Cart, Signup, Settings etc.
    │   ├── routes/       # Application routes and access checks
    │   ├── store/        # Redux store, actions and reducers
    │   └── utils/        # Shared helper logic
    └── package.json