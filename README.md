# Simple Learning Management System (LMS)

## Overview

This project is a simple Learning Management System (LMS) built using Django REST Framework for the backend and React for the frontend.

The application supports two user roles:

- Instructor
- Student

Instructors can create and manage courses, create chapters, and control chapter visibility. Students can browse courses, enroll in courses, and view public chapters.

---

## Features

### Instructor Features

- Create courses
- Delete courses
- View all created courses
- Create chapters within a course
- Set chapters as Public or Private
- Toggle chapter visibility
- View all chapters in a course

### Student Features

- View available courses
- Join courses
- View enrolled courses
- Access course details
- Read public chapters only
- Private chapters are hidden from students

---

## Tech Stack

### Backend

- Django 6
- Django REST Framework
- SQLite

### Frontend

- React
- React Router
- Axios
- Tailwind CSS

---

## Project Structure

```text
project-root/

├── backend/
│ ├── config/
│ ├── lms/
│ ├── manage.py
│ └── requirements.txt
│
├── frontend/
│ ├── src/
│ ├── public/
│ ├── package.json
│ └── vite.config.js
│
└── README.md
```

---

## Database Models

### Profile

Stores user role information.

```text
User
Role (Student / Instructor)
```

### Course

```text
Title
Description
Instructor
```

### Chapter

```text
Course
Title
Content
Public / Private
```

### Enrollment

```text
Student
Course
Enrollment Date
```

---

## API Endpoints

### Courses

```http
GET    /api/courses/
POST   /api/courses/
GET    /api/courses/{id}/
DELETE /api/courses/{id}/
POST   /api/courses/{id}/join/
```

### Chapters

```http
GET    /api/chapters/
POST   /api/chapters/
GET    /api/chapters/{id}/
PATCH  /api/chapters/{id}/
DELETE /api/chapters/{id}/
```

---

## Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Create virtual environment:

```bash
python -m venv venv
```

Activate virtual environment:

### Windows

```bash
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Apply migrations:

```bash
python manage.py migrate
```

Run server:

```bash
python manage.py runserver
```

Backend runs on:

```text
http://127.0.0.1:8000
```

---

## Frontend Setup

Navigate to frontend:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Run development server:

```bash
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

---

## Application Workflow

### Student Workflow

1. Enter Student Portal
2. View available courses
3. Join a course
4. View enrolled courses
5. Enter course
6. Read public chapters

### Instructor Workflow

1. Enter Instructor Portal
2. Create a course
3. Enter course
4. Create chapters
5. Set chapter visibility
6. Manage course content

---

## Architecture

Frontend and backend communicate through REST APIs using Axios.

```text
React Frontend
      |
      | Axios Requests
      v
Django REST Framework API
      |
      v
SQLite Database
```

---

## Requirements

```text
asgiref==3.11.1
Django==6.0.6
django-cors-headers==4.9.0
django-filter==25.2
djangorestframework==3.17.1
Markdown==3.10.2
sqlparse==0.5.5
```

---

## Author

Hanling Chen

University at Buffalo

Computer Science