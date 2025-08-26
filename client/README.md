# React Client for Apollo GraphQL

This is the client application for interacting with the Apollo Server GraphQL API. It is built with **React** and **Apollo Client**.

---

## Technologies

* React
* Apollo Client
* GraphQL

---

## Installation

1. Navigate to the `client` directory:

   ```bash
   cd client
   ```

2. Create a new React app (if not already created):

   ```bash
   npx create-react-app .
   ```

3. Install Apollo Client and GraphQL:

   ```bash
   npm install @apollo/client graphql
   ```

---

## Running the Client

Start the React app:

```bash
npm start
```

The application will run on:

```
http://localhost:3000/
```

Ensure that your Apollo Server is running at `http://localhost:4000/graphql`.

---

## App Structure

* **App.js**: Sets up the Apollo Client and ApolloProvider.
* **DisplayData.js**: Fetches and displays users from the GraphQL API.

---

## Notes

* Ensure the Apollo Server is running at `http://localhost:4000/graphql` before starting the React client.
* `DisplayData.js` queries all users and displays their data .

