# Product List — MERN CRUD App

A simple app to **add, view, edit and delete products**.

- **Backend**: Node.js, Express and MongoDB (Mongoose)
- **Frontend**: React, Vite and Tailwind CSS

Each product has a **name**, a **price** and an optional **description**. The app also saves when it was created and last updated.

---

## Requirements

- [Node.js](https://nodejs.org/) 20.12 or newer
- [MongoDB](https://www.mongodb.com/try/download/community) running on your computer, or a MongoDB Atlas connection string

---

## Quick start

Open **two terminals**.

**Terminal 1: backend**

```bash
cd Backend
npm install
npm run dev
```

You should see `MongoDB connected` and `Server is running on http://localhost:5050`.

**Terminal 2: frontend**

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

---

## Settings

The backend works without any setup. To change its settings, copy `Backend/.env.example` to `Backend/.env` and edit it:

| Variable | Default | What it is |
| --- | --- | --- |
| `PORT` | `5050` | Port of the API server |
| `MONGO_URI` | `mongodb://localhost:27017/shop` | MongoDB connection string |

> Port **5000** is not used on purpose: on macOS it is taken by AirPlay Receiver.

For the frontend:

| Variable | When to use it |
| --- | --- |
| `BACKEND_URL` | In development, if the backend is not on `http://localhost:5050` (example: `BACKEND_URL=http://localhost:6000 npm run dev`). |
| `VITE_API_URL` | For a production build, the address of your deployed backend (example: `https://my-api.com`). |

---

## API

Base URL: `http://localhost:5050/api/item`

| Method | Path | What it does |
| --- | --- | --- |
| `POST` | `/add-new-item` | Add a product |
| `GET` | `/product-list` | Get all products (newest first) |
| `GET` | `/product-list/:id` | Get one product |
| `PUT` | `/product/:id` | Edit a product |
| `DELETE` | `/product/:id` | Delete a product |

There is also `GET /api/health`, which returns `{ "status": "ok" }`.

**Example body** for add and edit:

```json
{ "name": "Laptop", "price": 1200, "description": "14 inch, 16GB RAM" }
```

**Rules**

- `name` is required, up to 100 characters.
- `price` is required and must be a number, 0 or more.
- `description` is optional, up to 500 characters.
- Other fields are ignored.

**Answers**

| Status | When |
| --- | --- |
| `200` / `201` | Success |
| `400` | Wrong data, for example a missing name, a negative price, a bad id or broken JSON. The `message` says what is wrong. |
| `404` | Product or route not found |
| `500` | Server or database error |

---

## Project structure

```text
ProductList-CRUD-App/
├── Backend/
│   ├── index.js                     # Express app, MongoDB connection, error handling
│   ├── models/Product.js            # Product schema and validation rules
│   ├── controllers/item.controller.js  # Add, list, get, edit and delete logic
│   ├── routers/itemRoutes.js        # API routes
│   └── .env.example                 # Example settings
└── frontend/
    ├── vite.config.js               # Sends /api requests to the backend in development
    └── src/
        ├── main.jsx                 # Starts React
        ├── App.jsx                  # The whole page: form and product cards
        ├── Apis/itemApi.js          # All API calls in one place
        └── index.css                # Tailwind
```

---

## Scripts

| Folder | Command | What it does |
| --- | --- | --- |
| `Backend` | `npm run dev` | Starts the API and restarts it when files change |
| `Backend` | `npm start` | Starts the API |
| `frontend` | `npm run dev` | Starts the frontend dev server |
| `frontend` | `npm run build` | Builds the frontend into `frontend/dist` |
| `frontend` | `npm run lint` | Checks the code with ESLint |
