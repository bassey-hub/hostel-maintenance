Hostel Maintenance Request System

Project Overview

The Hostel Maintenance Request System is a web-based application designed to streamline the process of reporting and managing maintenance issues across university hostel facilities. It replaces inefficient manual logbooks with a digital platform, allowing students to submit requests instantly and administrators to track repairs in real-time.

Course: Software Project Management

Team: Group A 1

> Features

For Students (Student Portal)

- Submit maintenance requests with Name, Room Number, and Issue Description.
- Select from specific halls (White, Crystal, Diamond, Emerald, Topaz, Nelson Mandela, Bethel, Ogden).
- Classify issues (Plumbing, Electrical, Furniture, Cleaning, Other).
- Mark requests as Low, Medium, or High priority.

For Administrators (Admin Dashboard)

- Centralized Dashboard: View all incoming requests in one place.
- Track total, pending, in-progress, and resolved requests.
- Update request status (Pending → In Progress → Resolved).
- Visual highlighting for "High Priority" issues.
- Organize and manage facility issues efficiently.

Technology Stack
Frontend: HTML5, Custom CSS (Blue/Gold Theme), Vanilla JavaScript (ES6)
Backend: Node.js, Express.js
Database: SQLite (Lightweight, serverless relational database)
API: RESTful Architecture

Installation & Setup Guide

Follow these steps to run the project locally on your machine.

Prerequisites

Ensure you have Node.js installed. (Download from nodejs.org)

Step 1: Clone or Download

Download the project folder hostel-maintenance-system.

Step 2: Install Dependencies

Open your terminal (Command Prompt or VS Code Terminal), navigate to the backend folder, and install the required packages:

cd backend
npm install

Step 3: Start the Server

Run the following command to start the backend server:

npm start

Note: On the first run, the system will automatically create the maintenance.db database file.

Step 4: Access the Application

Open your web browser and visit:

Landing Page: http://localhost:3000

Student Portal: http://localhost:3000/student

Admin Portal: http://localhost:3000/admin

Project Structure

hostel-maintenance-system/
├── backend/
│ ├── server.js # Main server logic and API endpoints
│ ├── package.json # Project dependencies
│ └── maintenance.db # SQLite database (auto-generated)
│
├── frontend/
│ ├── index.html # Landing page
│ ├── student-portal.html # Complaint submission form
│ ├── admin-portal.html # Admin dashboard
│ ├── css/
│ │ └── style.css # Custom styling
│ └── js/
│ ├── student.js # Frontend logic for students
│ └── admin.js # Frontend logic for admins
└── README.md # Project documentation
