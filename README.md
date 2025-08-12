# 🧠 SQL Agent – NL ↔ SQL ↔ ORM Converter (React + FastAPI)

This is a web application that converts natural language to SQL, SQL to ORM code, and allows you to talk to your database in natural language. It is a conversion of the original Streamlit application to a React frontend and a FastAPI backend.

## 🚀 Features

- **Natural Language to SQL:** Convert natural language queries to SQL.
- **SQL to ORM:** Convert SQL queries to Django or SQLAlchemy ORM code.
- **Talk to DB:** Connect to your PostgreSQL database and query it using natural language.
- **Modern UI:** A clean and responsive UI built with React and Material-UI.

## 🛠️ Tech Stack

- **Frontend:** React, Material-UI, Axios
- **Backend:** FastAPI, Python, OpenAI, psycopg2, pandas

## ⚙️ Getting Started

### Prerequisites

- Python 3.7+
- Node.js and npm
- A PostgreSQL database (for the "Talk to DB" feature)

### Backend Setup

1.  Navigate to the `backend` directory:
    ```sh
    cd backend
    ```
2.  Install the Python dependencies:
    ```sh
    pip install -r requirements.txt
    ```
3.  Create a `.env` file and add your OpenAI API key:
    ```sh
    echo "OPENAI_API_KEY=your_api_key" > .env
    ```
4.  Run the FastAPI server:
    ```sh
    uvicorn main:app --reload
    ```
    The backend will be running at `http://localhost:8000`.

### Frontend Setup

1.  Navigate to the `frontend` directory:
    ```sh
    cd frontend
    ```
2.  Install the Node.js dependencies:
    ```sh
    npm install
    ```
3.  Run the React development server:
    ```sh
    npm start
    ```
    The frontend will be running at `http://localhost:3000`.

## 🖼️ Screenshots

*Coming soon...*
