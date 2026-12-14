 JobTrack – Job Application Tracker

Overview

JobTrack is a MERN stack web application designed to help users manage and track their job applications in one place.

It provides a dashboard where users can add job applications, view application details, update application statuses, and monitor their job search progress.

Features

- **Dashboard:** Displays a summary of job applications.
- **Add Applications:** Add company name, job role, application status, and job link.
- **View Applications:** View all saved job applications in a table.
- **Update Status:** Track application progress through different stages.
- **Delete Applications:** Remove application records.
- **Search and Filter:** Search applications and filter them by status.
- **Responsive UI:** Dashboard layout adapts to different screen sizes.

Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend user interface |
| Vite | Frontend development and build tool |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB | Database |
| Mongoose | MongoDB object modeling |
| CSS | Styling and responsive design |
| Code0 | AI-assisted development |

Application Status

JobTrack supports the following application statuses:

- Applied
- Assessment
- Interview
- Selected
- Rejected

Project Architecture

The application follows a client-server architecture.

1. React frontend displays the dashboard and handles user interactions.
2. Express.js backend provides REST API endpoints.
3. Mongoose manages communication between the backend and MongoDB.
4. MongoDB stores job application information.

**Architecture flow:**

React Frontend → Express REST API → Mongoose → MongoDB

 Project Structure

```text
Jobtrack/
│
├── client/
│   ├── public/
│   └── src/
│       ├── api/
│       │   └── applications.js
│       ├── components/
│       │   ├── ApplicationForm.jsx
│       │   ├── ApplicationsTable.jsx
│       │   ├── Sidebar.jsx
│       │   ├── StatusBadge.jsx
│       │   ├── SummaryCard.jsx
│       │   ├── SummaryCards.jsx
│       │   └── Topbar.jsx
│       ├── App.jsx
│       ├── App.css
│       └── index.css
│
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── applicationController.js
│   ├── models/
│   │   └── Application.js
│   ├── routes/
│   │   └── applicationRoutes.js
│   ├── .env
│   └── server.js
│
├── .gitignore
└── README.md
```

API Endpoints

Base URL: `http://localhost:5000/api/applications`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Retrieve all applications |
| POST | `/` | Create a new application |
| PUT | `/:id` | Update an application |
| DELETE | `/:id` | Delete an application |

 Installation and Setup

Prerequisites

- Node.js and npm
- MongoDB Atlas account or MongoDB database
- Git

 1. Clone the Repository

```bash
git clone https://github.com/Mdgowsalya/Jobtrack.git
cd Jobtrack
```
 2. Set Up the Backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the placeholder with your MongoDB connection string. Keep this file private and never commit it to GitHub.

Start the backend:

```bash
npm run dev
```

The backend runs on `http://localhost:5000

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

**AI-Assisted Development – Code0**

Code0, a VS Code AI development extension, was used during the development of JobTrack.

The following activities were performed with Code0 assistance:

1. **Project Planning:** Used Code0 to plan the dashboard structure and identify reusable React components.
2. **Dashboard Development:** Used Code0 assistance to build the dashboard layout, navigation, summary cards, and application table.
3. **Component Development:** Created reusable components for application forms, status badges, summary cards, and navigation.
4. **API Integration:** Used Code0 assistance to connect the React frontend with the existing Express backend.
5. **Styling and Configuration:** Used Code0 assistance for responsive styling and Vite API proxy configuration.

**Verification**

- Reviewed the generated project changes.
- Code0 reported that the ESLint check completed successfully.
- Code0 reported that the production build completed successfully.
- Manual browser and mobile-device testing remain to be completed.

**Future Enhancements**

- User authentication and individual accounts.
- Application deadline reminders.
- Interview scheduling and notes.
- Analytics and application progress charts.
- Deployment to a cloud hosting platform.

**Repository**

GitHub: https://github.com/Mdgowsalya/Jobtrack



**Gowsalya M. D.**

