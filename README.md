# Learning Progress Tracker

A full-stack web application to manage learning activities and track the progress of learners in a training cohort.

## Features

### Coordinator
- View all learning activities.
- Create new learning activities.
- Edit existing activities.
- View learners in the cohort.
- Assign activities to learners.
- Prevent duplicate activity assignments.

### Learner
- Select a learner from the available list.
- View assigned learning activities.
- Update activity status:
  - Not Started
  - In Progress
  - Completed

### Dashboard
- View total learners.
- View total assignments.
- View completed assignments.
- Track progress using data stored in the database.

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React.js, Vite |
| Backend | Node.js, Express.js |
| Database | MySQL 8 |
| Database Driver | mysql2 |
| API | REST API |
| Testing | Jest, Supertest |
| Version Control | Git, GitHub |

## Project Structure

```text
Learning-Progress-Tracker/
├── client/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── App.jsx
│       └── main.jsx
├── database/
│   ├── schema.sql
│   └── seed.sql
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── middleware/
│   │   └── app.js
│   ├── tests/
│   ├── .env.example
│   └── package.json
├── .gitignore
└── README.md
```

## Prerequisites

Install the following before running the project:

- Node.js
- npm
- MySQL Server 8
- Visual Studio Code

## Database Setup

1. Open MySQL Workbench.
2. Execute `database/schema.sql` to create the database and tables.
3. Execute `database/seed.sql` to insert the initial sample data.

**Note:** Run the seed file only once on a fresh database. It inserts the initial sample records.

## Environment Configuration

Inside the `server` folder:

1. Create a copy of `.env.example`.
2. Rename the copy to `.env`.
3. Configure your local MySQL credentials.

Example:

```env
DB_HOST=localhost
DB_USER=tracker_app
DB_PASSWORD=your_database_password
DB_NAME=learning_tracker
DB_PORT=3306
PORT=5000
```

Do not commit the actual `.env` file to GitHub.

## Installation and Execution

### 1. Start the Backend

Open a terminal:

```bash
cd server
npm install
npm run dev
```

Backend runs at:

`http://localhost:5000`

### 2. Start the Frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/v1/learners` | Get all learners |
| GET | `/api/v1/activities` | Get all activities |
| POST | `/api/v1/activities` | Create an activity |
| PUT | `/api/v1/activities/:id` | Update an activity |
| GET | `/api/v1/learners/:id/assignments` | Get learner assignments |
| POST | `/api/v1/assignments` | Assign an activity |
| PATCH | `/api/v1/assignments/:id/status` | Update assignment status |
| GET | `/api/v1/cohort-summary` | Get cohort summary |

## Running Tests

From the server folder:

```bash
npm test
```

The backend tests use Jest and Supertest.

## Scope

This version focuses on the mandatory learning-progress tracking requirements.

Authentication and separate coordinator/learner role dashboards are not included in the current version and may be added as future enhancements.

## Future Enhancements

- User authentication using Passport.js.
- Separate coordinator and learner dashboards.
- Role-based access control.
- Deployment to a cloud platform.

## Author

Learning Progress Tracker – Full Stack Development Project.