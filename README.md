# Hostel Maintenance Request System

The Hostel Maintenance Request System is a web-based application designed to streamline the process of reporting and managing maintenance issues across university hostel facilities. It replaces inefficient manual logbooks with a digital platform, allowing students to submit requests instantly and administrators to track repairs in real-time.

---

## Features

### For Students (Student Portal)
* Submit maintenance requests with Name, Room Number, and Issue Description.
* Select from specific halls (White, Crystal, Diamond, Emerald, Topaz, Nelson Mandela, Bethel, Ogden).
* Classify issues (Plumbing, Electrical, Furniture, Cleaning, Other).
* Mark requests as Low, Medium, or High priority.

### For Administrators (Admin Dashboard)
* **Centralized Dashboard:** View all incoming requests in one place.
* **Track Metrics:** Monitor total, pending, in-progress, and resolved requests.
* **Manage Status:** Update request status seamlessly (Pending → In Progress → Resolved).
* **Priority Alerts:** Visual highlighting for "High Priority" issues.
* **Efficient Organization:** Organize and manage facility issues effectively.

---

## Technology Stack
* **Frontend:** HTML5, Custom CSS (Blue/Gold Theme), Vanilla JavaScript (ES6)
* **Backend:** Node.js, Express.js
* **Database:** SQLite (Lightweight, serverless relational database)
* **API:** RESTful Architecture

---

## Installation & Setup Guide

Follow these steps to run the project locally on your machine.

**Prerequisites:** 
Ensure you have Node.js installed. If not, download it from [nodejs.org](https://nodejs.org/).

**1. Clone or Download**  
Download the project folder `hostel-maintenance-system` to your local machine and open it in your code editor.

**2. Install Dependencies**  
Open your terminal (Command Prompt or VS Code Terminal), navigate to the backend folder, and install the required packages:
```bash
cd backend
npm install

```

**3. Start the Server**

Run the following command to start the backend server:

```bash
npm start

```

> **Note:** On the first run, the system will automatically create the `maintenance.db` database file.

**4. Access the Application**

Open your web browser and navigate to the following URLs:

* **Landing Page:** `http://localhost:3000`
* **Student Portal:** `http://localhost:3000/student`
* **Admin Portal:** `http://localhost:3000/admin`

---

## Project Structure

```text
hostel-maintenance-system/
├── backend/
│   ├── server.js               # Main server logic and API endpoints
│   ├── package.json            # Project dependencies
│   └── maintenance.db          # SQLite database (auto-generated)
│
├── frontend/
│   ├── index.html              # Landing page
│   ├── student-portal.html     # Complaint submission form
│   ├── admin-portal.html       # Admin dashboard
│   ├── css/
│   │   └── style.css           # Custom styling
│   └── js/
│       ├── student.js          # Frontend logic for students
│       └── admin.js            # Frontend logic for admins
└── README.md                   # Project documentation

```

```

```
