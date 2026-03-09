Maincrafts Internship(Task-4)

Project Overview

This project is part of the MERN Stack Internship (Task 4). Building upon the CRUD operations from the previous task, this application implements a secure Authentication System using JSON Web Tokens (JWT). This system mimics real-world security protocols used by platforms like Facebook and Gmail to protect user data and restrict access to specific features.


Key Features

User Registration: Securely register new users with password hashing.
Secure Login: Authenticate users and provide a JWT for session management.
Protected Routes: A dashboard/profile area accessible only to users with a valid token.
Session Management: Token storage in `LocalStorage` and a functional Logout system.


Technical Requirements

1. Backend (Express + MongoDB)

User Model: Includes fields for Name, Email, and Password.
Password Security: Utilizes `bcrypt.js` to hash passwords before saving them to the database.


API Routes:
`POST /register`: Hashes password and saves the new user. 
`POST /login`: Verifies credentials and returns a JWT token.
`GET /profile`: A protected route that validates the JWT before granting access.


2. Frontend (React)

Register Page: Form for users to enter their name, email, and password.
Login Page: Authenticates credentials and stores the received token in `LocalStorage`.
Dashboard: Displays user details only if the user is logged in.
Logout: A button to clear the token and end the session.



 Prerequisites & Installation
1. Global Tools

Before running the project, ensure you have the following installed:

Node.js & npm: The runtime and package manager required to run JavaScript on the server.
MongoDB Atlas: You need an active cluster and a connection string to store user data.
Postman: Recommended for testing your `/register` and `/login` endpoints before the frontend is ready.

2. Backend Dependencies

Navigate to the `backend` folder and install the necessary libraries for authentication:

npm install express mongoose bcryptjs jsonwebtoken cors dotenv


`bcryptjs`: Used to hash passwords securely before saving them.
`jsonwebtoken`: Used to generate and verify the authentication tokens.
`dotenv`: To securely manage your MongoDB URI and JWT Secret Key.

3. Frontend Dependencies

Navigate to the `frontend` (or `client`) folder and install the following:

npm install axios react-router-dom react-icons

`axios`: To make HTTP requests to your backend endpoints.
`react-router-dom`: Essential for navigating between the Login, Register, and Protected Dashboard pages.
`react-icons`: Used to provide a professional UI with scalable vector icons for the login forms and    dashboard

Getting Started

1. Clone the repository.
2. Setup Environment Variables: Create a `.env` file in the backend folder and add:

MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_random_secret_key

3. Run the Backend: `npm start` (or `npm run dev` if using nodemon).
4. Run the Frontend: `npm start`.


Tools & Resources
Database: MongoDB Atlas 
API Testing: Postman 
Development: VS Code 

