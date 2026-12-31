# Employee Management System

A full-stack Employee Management System built using the MERN Stack. This application helps manage employee records with a clean, responsive and user-friendly dashboard.

## Features

- Add new employees
- View all employees
- Update employee details
- Delete employee records
- Search employees
- Filter employees by department
- Dashboard with employee statistics
- Responsive user interface

## Technologies Used

**Frontend**
- React.js
- Vite
- Tailwind CSS
- CSS
- Axios
- React Router DOM
- Lucide React

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- dotenv
- CORS

## Project Structure

```text
Employee Management System/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd employee-management-system
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
npm run dev
```

### 3. Setup Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

`http://localhost:5173`

Backend runs at:

`http://localhost:5000`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/employees | Add employee |
| GET | /api/employees | Get all employees |
| GET | /api/employees/:id | Get employee by ID |
| PUT | /api/employees/:id | Update employee |
| DELETE | /api/employees/:id | Delete employee |

## Database

MongoDB is used to store employee information, including name, email, phone, department, position and salary.

## Author

**Sakshi Gayki**

MERN Stack Developer | B.Tech Computer Science

---

*This project was developed for learning and practical implementation of full-stack web development.*