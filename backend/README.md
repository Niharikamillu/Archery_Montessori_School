# Archery Montessori School Backend

This is the backend API for the Archery Montessori School Web Application, built with FastAPI and PostgreSQL.

## Features
* Complete backend setup
* PostgreSQL integration
* FastAPI APIs for Enquiries
* SQLAlchemy models with automatic table generation
* Validation using Pydantic
* CORS enabled for frontend connection (`http://localhost:3000`)
* Swagger UI configured

## Tech Stack
* **Python**
* **FastAPI**
* **SQLAlchemy**
* **Pydantic**
* **PostgreSQL (Psycopg2)**
* **Uvicorn**
* **Python-dotenv**

## Folder Structure
```
backend/
├── database.py       # Database connection and session management
├── main.py           # FastAPI application, API routes, and CORS setup
├── models.py         # SQLAlchemy ORM models definition
├── schemas.py        # Pydantic schemas for data validation
├── .env.example      # Example environment variables
├── requirements.txt  # Python dependencies
└── README.md         # Setup and run instructions
```

## Setup Instructions

### 1. PostgreSQL Database Setup
1. Install PostgreSQL on your system if you haven't already.
2. Open your PostgreSQL CLI (e.g., `psql`) or a GUI tool like pgAdmin.
3. Create the database:
   ```sql
   CREATE DATABASE archery_school_db;
   ```
4. Note down your PostgreSQL username and password.

### 2. Backend Setup
1. Open a terminal and navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Create a virtual environment (optional but recommended):
   ```bash
   python -m venv venv
   # On Windows:
   venv\Scripts\activate
   # On macOS/Linux:
   source venv/bin/activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Copy `.env.example` to `.env` and update the `DATABASE_URL` with your PostgreSQL credentials:
   ```bash
   cp .env.example .env
   ```
   Edit `.env` and replace `user` and `password` with your credentials:
   `DATABASE_URL=postgresql://user:password@localhost:5432/archery_school_db`

### 3. Running the Server
Run the FastAPI application using `uvicorn`:
```bash
uvicorn main:app --host 0.0.0.0 --port 8080 --reload
```

### 4. API Endpoints
The server will run on `http://localhost:8080`.

* **Swagger UI (Interactive API Docs):** `http://localhost:8080/docs`
* **POST `/register`:** Save a new admission enquiry.
* **GET `/enquiries`:** Fetch all admission enquiries.
