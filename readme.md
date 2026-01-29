Based on the code provided in the `task-management.js` file, here is a complete and professional `README.md`.

***

# Task Management REST API

A lightweight RESTful API built with **Node.js** and **Express** that allows users to create, read, update, and delete (CRUD) tasks. The application persists data locally using a JSON file (`tasks.json`), acting as a simple file-based database.

## 📋 Project Overview

This project demonstrates the fundamentals of backend development, including:
*   Handling HTTP requests (`GET`, `POST`, `PUT`, `DELETE`).
*   Reading and writing to the file system (`fs`) for data persistence.
*   Input validation and error handling.
*   Dynamic routing with parameters.

## 🚀 Features

*   **View Tasks:** Retrieve a list of all tasks or a specific task by ID.
*   **Add Tasks:** Create new tasks with a title and description (auto-assigns ID and "pending" status).
*   **Duplicate Check:** Prevents adding tasks with identical titles and descriptions.
*   **Update Tasks:** Modify existing tasks and automatically mark them as "completed".
*   **Delete Tasks:** Remove tasks permanently from the record.
*   **Persistence:** Data remains saved in `tasks.json` even after the server restarts.

## 🛠️ Technologies Used

*   **Node.js**: Server runtime.
*   **Express.js** (^5.1.0): Web framework.
*   **File System (fs)**: Native Node module for reading/writing JSON data.
*   **Nodemon**: For development (hot-reloading).

## 📦 Installation & Setup

1.  **Clone the repository** (or download files):
    ```bash
    git clone https://github.com/dharamdan01/simple-task-manager-backend
    cd simple-task-manager-backend
    ```

2.  **Install Dependencies:**
    ```bash
    npm install
    ```

3.  **Start the Server:**
    ```bash
    npm start
    ```
    *The server will start on Port 5000.*

## 🔌 API Endpoints

**Base URL:** `http://localhost:5000`

### 1. Get All Tasks
Retrieves the list of all stored tasks.
*   **Method:** `GET`
*   **Endpoint:** `/tasks`
*   **Response:** JSON Array of tasks or a message if empty.

### 2. Get Single Task
Retrieves specific details of a task by its ID.
*   **Method:** `GET`
*   **Endpoint:** `/tasks/:id`
*   **Example:** `/tasks/1`

### 3. Create New Task
Adds a new task to the list.
*   **Method:** `POST`
*   **Endpoint:** `/tasks`
*   **Headers:** `Content-Type: application/x-www-form-urlencoded`
*   **Body Params:**
    *   `title` (string)
    *   `description` (string)
*   **Logic:** Defaults status to "pending".

### 4. Update Task
Updates a task's details and sets its status to "completed".
*   **Method:** `PUT`
*   **Endpoint:** `/tasks/:id`
*   **Headers:** `Content-Type: application/x-www-form-urlencoded`
*   **Body Params:**
    *   `title` (string)
    *   `description` (string)

### 5. Delete Task
Removes a task from the database.
*   **Method:** `DELETE`
*   **Endpoint:** `/tasks/:id`

## 📂 Project Structure

```text
├── node_modules/       # Dependencies
├── logic.png           # (Optional) Diagram of logic
├── package.json        # Project metadata & scripts
├── task-management.js  # Main server file (Entry Point)
├── tasks.json          # Database file (JSON storage)
└── .gitignore          # Files ignored by Git
```

## 📝 Usage Notes

*   **Data Format:** The API expects form-urlencoded data (`x-www-form-urlencoded`) for POST and PUT requests, as configured by the middleware:
    ```javascript
    app.use(express.urlencoded({extended: false}));
    ```
*   **ID Handling:** IDs are generated sequentially based on the array length.

## 📄 License

This project is licensed under the ISC License.

***

### Suggested Repository Name & Description

Here are a few options for naming this repository:

**Option 1: Clear & Functional**
*   **Name:** `node-express-task-api`
*   **Description:** A RESTful API for managing tasks using Node.js, Express, and local JSON persistence.

**Option 2: Skill Focused**
*   **Name:** `express-filesystem-crud`
*   **Description:** Demonstration of CRUD operations and file-system database management using Express.js.

**Option 3: Simple**
*   **Name:** `simple-task-manager-backend`
*   **Description:** A lightweight backend service for a task management application.