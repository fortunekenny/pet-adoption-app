# pet-adoption-app
# Pet Adoption API
A simple API to manage pets for adoption.

# What is this?
A basic backend API that lets you add, view, update, and delete pets. All data is saved in a JSON file.

# Team Members
Member 1 - Routes (API endpoints)
Member 2 - File Storage (read/write JSON)
Member 3 - Validation (check data)
Member 4 - Testing & README

# What you can do
- Add a new pet
- See all pets
- See one pet
- Update pet info
- Delete a pet
- Adopt a pet
- Filter pets by type (dog, cat, etc.)

# Tech Stack
- Node.js
- Express
- JSON file storage
- No database needed

Quick Setup
# Clone the project
git clone https://github.com/fortunekenny/pet-adoption-app.git

# Go to folder
cd pet-adoption-app

# Install packages
npm install

# Start server
npm start

Server runs at: http://localhost:3000

# API Endpoints
Action	            Method	        URL
Get all pets	    GET	            /pets
Get one pet	        GET	            /pets/1
Add pet	            POST	        /pets
Update pet	        PUT	            /pets/1
Delete pet	        DELETE	        /pets/1
Adopt pet	        POST	        /pets/1/adopt
Find All Adoption   GET             /applications
Get one adoption	GET	            /applications/1
Submit adoption     POST	        /applications
Update adoption	    PUT	            /pets/1
Delete adopption	DELETE	        /pets/1

Filter by type	    GET	            /pets?type=dog

# How to Use
1. Add a Pet

POST /pets
Send this:

{
  "name": "Max",
  "type": "dog",
  "breed": "Golden Retriever",
  "age": 3
}

2. Get All Pets

GET /pets
Response:

{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Max",
      "type": "dog",
      "breed": "Golden Retriever",
      "age": 3,
      "adopted": false,
      "createdAt": "2026-01-15T10:30:00.000Z",
      "updatedAt": "2026-01-15T10:30:00.000Z"
    }
  ]
}
3. Get One Pet
GET /pets/1

4. Update a Pet

PUT /pets/1
Send what you want to change:

{
  "name": "Maximus",
  "age": 4
}

5. Delete a Pet

DELETE /pets/1

6. Adopt a Pet

POST /pets/1/adopt

7. Filter by Type

GET /pets?type=dog
GET /pets?type=cat

# What gets validated

Field	            Required	            Rules
name	            Yes	                    At least 2 characters
type	            Yes	                    dog, cat, bird, rabbit, fish, other
breed	            Yes	                    Any text
age	                Yes	                    Number, not negative
adopted	            No	                    true or false (default: false)


# Status Codes You'll See
200 - Everything worked
201 - Pet created
400 - Something wrong with your data
404 - Pet not found
500 - Server error

# Example Data
[
  {
    "id": 1,
    "name": "Buddy",
    "type": "dog",
    "breed": "Golden Retriever",
    "age": 2,
    "adopted": false,
    "createdAt": "2026-01-15T10:30:00.000Z",
    "updatedAt": "2026-01-15T10:30:00.000Z"
  }
]
