# 🚌 Transport Management System

A full stack transportation management platform for interprovincial bus companies built with:

- **Flask**
- **React**
- **MySQL**
- **SQLAlchemy**
- **Tailwind CSS v4**
- **JWT Authentication**

The system includes:

- Administrative dashboard
- Complete CRUD management
- Customer booking interface
- Ticket reservation system
- RESTful API
- Responsive modern UI

---

# 📌 Features

## 👨‍💼 Admin Features

The administrator panel allows complete management of the transportation system.

### Modules

- Passengers
- Buses
- Drivers
- Routes
- Trips
- Tickets
- Payments
- Terminals

### Functionalities

- Create, edit, and manage records
- Search and filter data
- Status management instead of unsafe deletion
- Dashboard with statistics
- Responsive tables
- Confirmation modals
- Toast notifications
- Loading states

---

## 👤 Customer Features

Customers can:

- Register accounts
- Login securely
- Browse available trips
- View routes and schedules
- Book tickets
- Select seats
- View purchased tickets

---

# 🏗️ Project Architecture

## Backend

Built using Flask REST APIs.

### Technologies

- Flask
- SQLAlchemy
- Marshmallow
- Flask-CORS
- PyMySQL
- JWT Authentication

### Backend Structure

```bash
backend/
│
├── app.py
├── config.py
├── extensions.py
│
├── models/
├── routes/
├── schemas/
├── services/
└── utils/
```

---

## Frontend

Built using React + Vite + Tailwind CSS v4.

### Technologies

- React
- Vite
- Tailwind CSS v4
- Axios
- React Router DOM
- React Hot Toast

### Frontend Structure

```bash
frontend/
│
├── src/
│   ├── api/
│   ├── components/
│   ├── context/
│   ├── layouts/
│   ├── pages/
│   ├── routes/
│   └── utils/
```

---

# 🗄️ Database Design

The project uses a relational database model.

## Main Entities

- Passenger
- Terminal
- Route
- Bus
- Driver
- Trip
- Ticket
- Payment

---

# 🔄 Entity Relationships

- A route connects two terminals
- A trip belongs to a route
- A trip uses one bus and one driver
- A passenger can own multiple tickets
- A ticket belongs to one trip
- A payment belongs to one ticket

---

# 🚀 Installation Guide

# 1️⃣ Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
```

---

# 2️⃣ Backend Setup

## Enter backend folder

```bash
cd backend
```

## Create virtual environment

```bash
python -m venv venv
```

## Activate environment

### Windows

```bash
venv\\Scripts\\activate
```

### Linux / Mac

```bash
source venv/bin/activate
```

---

## Install dependencies

```bash
pip install -r requirements.txt
```

---

## Configure Database

Update your MySQL credentials inside:

```python
app.config['SQLALCHEMY_DATABASE_URI']
```

Example:

```python
mysql+pymysql://root:password@localhost:3306/finalproject
```

---

## Run backend server

```bash
python app.py
```

Backend will run at:

```bash
http://127.0.0.1:5000
```

---

# 3️⃣ Frontend Setup

## Enter frontend folder

```bash
cd frontend
```

---

## Install dependencies

```bash
npm install
```

---

## Install required packages

```bash
npm install react-router-dom axios react-hot-toast
```

---

## Run frontend

```bash
npm run dev
```

Frontend will run at:

```bash
http://localhost:5173
```

---

# 🎨 Tailwind CSS v4 Setup

This project uses Tailwind CSS v4.

## Install Tailwind

```bash
npm install tailwindcss @tailwindcss/vite
```

---

## vite.config.js

```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
})
```

---

## src/index.css

```css
@import "tailwindcss";
```

---

# 🔐 Authentication

The system supports:

- User registration
- Login
- Protected routes
- Customer sessions

---

# 📡 REST API

## Example Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/trips` | Get all trips |
| POST | `/tickets` | Create ticket |
| PUT | `/drivers/<id>` | Update driver |
| DELETE | `/payments/<id>` | Delete payment |
| POST | `/auth/login` | Login |

---

# 🎟️ Ticket Booking System

Customers can:

- Browse available trips
- Select seats
- Book tickets
- View purchased tickets

---

# 📊 Dashboard

The admin dashboard includes:

- Total passengers
- Total trips
- Total tickets
- Revenue statistics
- Quick system overview

---

# 🧠 Nested Serialization

The backend uses Marshmallow Nested Fields to serialize relationships.

Example:

```python
route = fields.Nested(RouteSchema)
```

This allows frontend access such as:

```js
trip.route.origin_terminal.city
```

---

# 🛡️ Security Considerations

Implemented improvements include:

- Authentication system
- Status-based deactivation
- Database integrity constraints
- Protected frontend routes
- Validation handling

---

# ⚠️ Important Design Decision

Critical entities are not deleted directly.

Instead, status systems are used:

- Active / inactive drivers
- Active / maintenance buses
- Scheduled / cancelled trips

This improves data integrity and prevents accidental loss of information.

---

# 📱 Responsive Design

The frontend is fully responsive and optimized for:

- Desktop
- Tablets
- Mobile devices

---

# 🔮 Future Improvements

Possible future enhancements:

- Online payment gateway
- QR ticket validation
- Email notifications
- Seat map visualization
- Real-time trip tracking
- Mobile application
- Analytics dashboard

---

# 📸 Screenshots

## Admin Dashboard

_Add screenshot here_

---

## Trip Booking

_Add screenshot here_

---

## Customer Interface

_Add screenshot here_

---

# 👨‍💻 Author

Developed by:

**Your Name**

---

# 📄 License

This project is for educational and academic purposes.

---
