# 📚 Library Management System

A web-based Library Management System built with **Angular, Node.js, Express.js, and MongoDB**. The application allows members to browse and borrow books, while librarians can monitor and manage book loans.

## 🚀 Project Overview

The Library Management System provides two types of users:

- **Member:** Can browse books, search for books, view book details, borrow books, view borrowed books, and return books.
- **Librarian:** Can view active loans, check member and book details, identify overdue loans, and mark books as returned.

**Note:** This project uses mock user selection instead of real authentication. Users select a predefined user from a dropdown, and the application displays features based on their assigned role.

## ✨ Features

### 👤 Member
- Browse all available books.
- Search books by title or author.
- View book details.
- Borrow available books.
- View personal borrowing history.
- Check borrowing dates and due dates.
- Track active, returned, and overdue statuses.
- Return borrowed books.

### 📖 Librarian
- View all active loans.
- View member and book information.

## 🛠️ Technologies Used

### Frontend
- Angular
- TypeScript
- HTML5
- CSS3

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose

### Development Tools
- Visual Studio Code
- Postman
- Git and GitHub
- npm

## 📂 Project Structure

```text
library-management-system/
│
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── config/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   └── frontend/
│       ├── src/
│       │   └── app/
│       │       ├── models/
│       │       ├── services/
│       │       ├── app.ts
│       │       ├── app.html
│       │       └── app.css
│       └── package.json
│
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
gh repo clone DhananjayMallik/SoftWare-Engineer-Intern
cd library-management-system
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Configure your MongoDB connection and environment variables in the backend `.env` file.

Example:

```env
PORT
MONGO_URI=your_mongodb_connection_string
```

Start the backend server:

```bash
npm run dev
```

Backend runs at:

```text
http://localhost:4000
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend/frontend
npm install
```

Start the Angular development server:

```bash
ng serve
```

Open the application:

```text
http://localhost:4200
```

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/users` | Get all mock users |
| GET | `/api/books` | Get all books |
| GET | `/api/loans` | Get all active loans |
| POST | `/api/loans/borrow` | Borrow a book |
| GET | `/api/loans/my/:userId` | Get a member's loans |
| PUT | `/api/loans/return/:id` | Return a borrowed book |



## 👥 User Roles

| Role | Permissions |
|---|---|
| Member | Browse, search, borrow, and return books; view personal loans |
| Librarian | View active loans, identify overdue loans, and manage returns |

## 🖥️ Application Workflow

1. Start the backend server.
2. Start the Angular frontend.
3. Open the application in your browser.
4. Select a mock user from the dropdown.
5. Continue to the dashboard.
6. Use the available features according to the selected user's role.

