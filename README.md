# pet-adoption-app
# 🐾 Pet Adoption API

## Project 12 – Backend Mini Project

### Description

The Pet Adoption API is a RESTful API built with **Node.js** and **Express.js**. It allows users to manage pets and adoption applications. The API supports creating, retrieving, updating, deleting, and managing adoption requests. Data is stored in JSON files using the Node.js `fs/promises` module.

---

# Technologies Used

- Node.js
- Express.js
- ES Modules (import/export)
- fs/promises
- path
- JSON File Storage

---

# Project Structure

```
pet-adoption-app/
│
├── data/
│   ├── application.js
│   └── pets.js
│
├── src/
│   ├── classes/
│   │   ├── adoptAppClass.js
│   │   └── petClass.js
│   │
│   ├── controllers/
│   │   ├── adoptController.js
│   │   └── petController.js
│   │
│   ├── models/
│   │   ├── adoptApplication.js
│   │   └── pet.js
│   │
│   └── routes/
│       ├── adoptRoutes.js
│       └── petRoutes.js
│
├── server.js
├── package.json
├── package-lock.json
├── README.md
└── .gitignore
```

---

# Installation

Clone the repository.

```bash
git clone <your-github-repository>
```

Open the project folder.

```bash
cd pet-adoption-app
```

Install dependencies.

```bash
npm install
```

Start the server.

```bash
npm start
```

The application will run on

```
http://localhost:3000
```

---

# API Endpoints

## Pets

### Get All Pets

```
GET /pets
```

Returns every pet in the system.

---

### Get One Pet

```
GET /pets/:id
```

Returns one pet using its ID.

---

### Add a New Pet

```
POST /pets
```

Example Request

```json
{
  "id": "1",
  "name": "Buddy",
  "type": "Dog",
  "breed": "Labrador",
  "age": 2
}
```

---

### Update Pet

```
PUT /pets/:id
```

Example

```json
{
    "age":3
}
```

---

### Delete Pet

```
DELETE /pets/:id
```

---

# Adoption Applications

### View All Applications

```
GET /applications
```

---

### Get Application By ID

```
GET /applications/:id
```

---

### Submit Adoption Application

```
POST /applications
```

Example Request

```json
{
    "applicationId":"1",
    "petId":"1",
    "applicantName":"John Doe",
    "email":"john@example.com"
}
```

---

### Update Application

```
PUT /applications/:id
```

---

### Delete Application

```
DELETE /applications/:id
```

---

# Validation

The API validates the following:

- Required fields
- Correct data types
- Unique IDs
- Valid pet information
- Valid adoption application information

---

# HTTP Status Codes

| Status | Description |
|---------|-------------|
|200|Request Successful|
|201|Resource Created|
|400|Bad Request|
|404|Not Found|
|500|Internal Server Error|

---

# Team Members

| Member | Responsibility |
|---------|----------------|
| Member 1 | Routes |
| Member 2 | File Storage |
| Member 3 | Validation |
| Member 4 | Testing & README |

Replace the placeholders above with your actual team members before submitting.

---

# Git Workflow

This project follows the required GitHub workflow.

- Feature branches were used for development.
- Pull Requests were reviewed before merging.
- Small commits with meaningful commit messages were made.
- The `main` branch remained stable throughout development.

Example branch names:

```
feature/routes
feature/file-storage
feature/validation
feature/testing-readme
```

---

# Known Limitations

- Uses JSON files instead of a database.
- No authentication or user login.
- IDs are manually provided.
- Not designed for large-scale production use.

---

# Future Improvements

- Connect to MongoDB.
- Add authentication and authorization.
- Upload pet images.
- Add pagination.
- Improve validation using middleware.

---

# Authors

Backend Mini Project

Pet Adoption API

Built with Node.js and Express.js for the Backend Mini Projects coursework.