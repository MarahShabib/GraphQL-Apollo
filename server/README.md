# Apollo Server & GraphQL API

This is a simple GraphQL API built using **Apollo Server** and **Node.js**. It provides queries and mutations to manage **users** and **movies**.

---

## Technologies

* Node.js
* Apollo Server
* GraphQL
* Nodemon (for development)

---

## Installation

1. Clone the repository:

   ```bash
   git clone (https://github.com/MarahShabib/GraphQL-Apollo.git)
   cd server
   ```

2. Initialize npm (if not already done):

   ```bash
   npm init -y
   ```

3. Install dependencies:

   ```bash
   npm install apollo-server graphql 
   npm install nodemon --save-dev
   ```

4. Install Apollo GraphQL extension in VS Code for development (optional but recommended).

---

## Running the Server

Add a script to `package.json` for development with nodemon:

```json
"scripts": {
  "start": "node index.js",
  "dev": "nodemon index.js"
}
```

Run the server:

```bash
npm run dev
```

The server will start at:

```
http://localhost:4000/
```

You can access the GraphQL Playground to test your queries and mutations.

---

## GraphQL Schema

### Types

```graphql
type User {
    id: ID!
    name: String!
    username: String!
    age: Int!
    nationality: Nationality!
    friends: [User]
    favoriteMovies: [Movie]
}

type Movie {
    id: ID!
    name: String!
    yearOfPublication: Int!
    isInTheaters: Boolean!
}

enum Nationality {
    Palestinian
    Canadian
    Indian
    Italian
    Mexican
}
```

### Inputs

```graphql
input CreateUserInput {
    name: String!
    username: String!
    age: Int!
    nationality: Nationality = Palestinian
}

input UpdateUsernameInput {
    id: ID!
    newUsername: String!
}
```

---

## Queries

```graphql
# Get all users
users: [User!]!

# Get a single user by ID
user(id: ID!): User

# Get all movies
movies: [Movie!]!

# Get a single movie by name
movie(name: String!): Movie!
```

---

## Mutations

```graphql
# Create a new user
createUser(input: CreateUserInput!): User

# Update an existing user's username
updateUsername(input: UpdateUsernameInput!): User

# Delete a user by ID
deleteUser(id: ID!): User
```

---

## Example Data

* Users are stored in `FakeData.js` (or similar file)
* Movies are stored in `FakeData.js`
* Favorite movies for a user are automatically filtered between the years 2000–2010.

---


