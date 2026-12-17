# EcoTrack – Environmental Project Management System

EcoTrack is a web-based environmental project management application developed to help organizations manage sustainability initiatives, monitor project progress, track environmental activities, and manage team members.

The application provides a centralized dashboard, project management features, activity tracking, team management, and reports to support environmental project monitoring.

## Live Application

- **Frontend:** https://ecotrack-frontend-swrp.onrender.com
- **Backend:** https://ecotrack-backend-7y1s.onrender.com
- **GitHub Repository:** https://github.com/AnjaliTDev/EcoTrack

## Features

- User authentication and role-based access control.
- Dashboard displaying project statistics.
- Create, view, update, and delete environmental projects.
- Track tree plantation targets and achievements.
- Manage environmental activities.
- Manage team members.
- Reports with charts and project performance.
- Admin-only access to management operations.
- Responsive interface for desktop and mobile devices.
- Data validation and error handling.
- Persistent cloud database storage.

## Application Screenshots

### Login Page
![EcoTrack Login](screenshots/login.png)

### Dashboard
![EcoTrack Dashboard](screenshots/dashboard.png)

### Projects Management
![EcoTrack Projects](screenshots/projects.png)

### Project List
![EcoTrack Project List](screenshots/projectslist.png)

### Activities Management
![EcoTrack Activities](screenshots/activities1.png)

### Reports and Analytics
![EcoTrack Reports](screenshots/reports.png)

## Technology Stack

### Frontend
- React.js
- Vite
- React Router
- Recharts
- Lucide React
- CSS

### Backend
- Node.js
- Express.js
- REST APIs
- JWT Authentication
- bcryptjs

### Database and Deployment
- MongoDB Atlas
- Mongoose
- Render
- GitHub

## Project Structure

```text
EcoTrack/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── backend/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── server.js
│   └── package.json
│
├── screenshots/
│   ├── login.png
│   ├── dashboard.png
│   ├── projects.png
│   ├── projectslist.png
│   ├── activities1.png
│   └── reports.png
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/AnjaliTDev/EcoTrack.git
cd EcoTrack
```

### 2. Install frontend dependencies

```bash
cd frontend
npm install
```

### 3. Install backend dependencies

Open another terminal:

```bash
cd backend
npm install
```

### 4. Configure environment variables

Create a `.env` file inside the backend folder.

Configure the following variables using your own secure values:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
JWT_SECRET=your_secure_secret
ADMIN_NAME=EcoTrack Admin
ADMIN_EMAIL=your_admin_email
ADMIN_PASSWORD=your_secure_password
```

Never upload `.env` files, database passwords, or authentication secrets to GitHub.

### 5. Start the backend

```bash
cd backend
node server.js
```

### 6. Start the frontend

Open another terminal:

```bash
cd frontend
npm run dev
```

Open the local URL displayed by Vite in your browser.

## User Roles

### Administrator
- Manage environmental projects.
- Create, update, and delete activities.
- Manage team members.
- Access organization settings.

### Regular User
- View dashboard statistics.
- View projects and activities.
- View reports and team information.
- Cannot perform administrative operations.

## Database

EcoTrack uses MongoDB Atlas for cloud database storage.

Mongoose is used to define models and interact with the database.

The application stores project, activity, team member, and user information.

## Deployment

The application is deployed using Render.

- React frontend hosted as a Render Static Site.
- Node.js and Express backend hosted as a Render Web Service.
- MongoDB Atlas used for cloud database storage.

## Future Improvements

- Export reports as PDF or Excel.
- Interactive maps for environmental projects.
- Advanced analytics and notifications.
- Password reset functionality.
- Persistent organization settings.
- Activity audit logs.

## Project Purpose

Developed as part of the Technical Assistant Intern assignment for Akshaya Vana Climate Ventures Private Limited.
