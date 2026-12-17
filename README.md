
# EcoTrack – Environmental Project Management System

EcoTrack is a web-based environmental project management application developed to help organizations manage sustainability initiatives, monitor project progress, track environmental activities, and manage team members.

## Features

- User authentication and role-based access control.
- Dashboard displaying project statistics.
- Create, view, update and delete environmental projects.
- Track tree plantation targets and achievements.
- Manage environmental activities.
- Manage team members.
- Reports with charts and project performance.
- Admin-only access to management operations.
- Responsive interface for desktop and mobile devices.
- Data validation and error handling.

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

### Database
- MongoDB
- Mongoose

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
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd EcoTrack
```

### 2. Install frontend dependencies

```bash
cd frontend
npm install
```

### 3. Install backend dependencies

```bash
cd ../backend
npm install
```

### 4. Configure environment variables

Create a `.env` file inside the backend folder.

Add the following variables:

```env
MONGO_URI=mongodb://127.0.0.1:27017/ecotrack
PORT=5000
JWT_SECRET=your_secure_secret
ADMIN_NAME=EcoTrack Admin
ADMIN_EMAIL=admin@ecotrack.com
ADMIN_PASSWORD=your_secure_password
```

Use your own secure values. Never upload the `.env` file to GitHub.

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
- Manage activities.
- Manage team members.
- Access organization settings.

### Regular User
- View dashboard statistics.
- View projects and activities.
- View reports and team information.
- Cannot perform administrative operations.

## Future Improvements

- Cloud database integration.
- Live deployment.
- Export reports as PDF or Excel.
- Interactive maps for environmental projects.
- Advanced analytics and notifications.

## Project Purpose

Developed as part of the Technical Assistant Intern assignment for Akshaya Vana Climate Ventures Private Limited.
