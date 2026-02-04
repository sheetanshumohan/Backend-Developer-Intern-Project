# Scalable Task Management System (Intern Assignment)

## Project Overview
This project is a secure, scalable backend system with a supporting frontend UI. It features a RESTful API with JWT-based authentication, Role-Based Access Control (RBAC), and full CRUD functionality for a secondary "Tasks" entity.

## Tech Stack

- Backend: Node.js, Express.js 
- Database: MongoDB / PostgreSQL (Schema included) 
- Authentication: JWT (JSON Web Tokens) with password hashing 
- Validation: Zod for input sanitization
- Frontend: React.js / Vite (Supportive UI) 
- Logging: Morgan for request tracking

## Scalability Note
To ensure this system can scale for high-performance Web3 and trading environments:

- Microservices: The Auth and Task modules can be decoupled into independent services to scale horizontally under high load.
- Caching (Redis): Implementing Redis to cache frequently accessed data would significantly reduce database read latency.
- Load Balancing: Deploying multiple instances of the API behind a Load Balancer ensures high availability and traffic  distribution.
- Containerization: The application is built for deployment readiness using modular folder structures, easily adaptable for Docker.

## Features & Security

- Authentication: Secure registration and login with password hashing and JWT token handling.
- RBAC: Routes are protected based on user roles (User vs. Admin).
- Validation: Input sanitization and validation performed via Zod to prevent malicious data entry.
- API Versioning: All endpoints follow the /api/v1/ standard

## Installation & Setup

### Prerequisites
Node.js (v16+)
MongoDB Instance

### Backend Setup
cd backend
npm install
Create a .env file and add your MONGODB_URI and JWT_SECRET.
npm run dev

### Frontend Setup
cd frontend
npm create vite@latest
npm run dev

## API Documentation

A complete Postman Collection is included in the /docs folder.
Base URL: http://localhost:5000/api/v1
Auth: POST /auth/register, POST /auth/login
Tasks: GET /tasks, POST /tasks, PUT /tasks/:id, DELETE /tasks/:id


## Submission Deliverables
As requested in the assignment instructions:

- Backend Project: Hosted on GitHub with this README.
- Working APIs: Fully functional Auth and CRUD endpoints.
- Basic Frontend: React-based UI for API interaction.
- API Documentation: Postman collection included in backend/src/docs.
- Scalability Note: Included above.
- Log Files: Generated using morgan and attached to the submission email.