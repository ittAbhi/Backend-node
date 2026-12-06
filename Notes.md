
# 🚀 Backend Development Notes

> Quick revision notes for Node.js, Express.js and REST APIs.

---

## 📦 1. Initialize a Node.js Application

```bash
npm init -y
```

Creates a `package.json` file with default configuration.

### Install Express

```bash
npm install express
```

---

## 📁 2. Important Project Files

| File / Folder | Purpose |
|---|---|
| `node_modules/` | Contains installed packages and dependencies |
| `package.json` | Project details, scripts and dependencies |
| `package-lock.json` | Records exact dependency versions |
| `server.js` | Starts the server |
| `src/app.js` | Creates the Express app and defines routes |

> [!NOTE]
> We generally create the Express application inside `src/app.js` and start the server from `server.js`.

---

## 🌐 3. HTTP Methods

| Method | Purpose |
|---|---|
| `GET` | Fetch data from the server |
| `POST` | Send or create data on the server |
| `PATCH` | Partially update existing data |
| `PUT` | Replace existing data |
| `DELETE` | Delete data from the server |

---

## ⚡ 4. Express.js

**Express.js** is a web framework for Node.js used to build servers and APIs.

### Create an Express App

```javascript
const express = require('express');

const app = express();

app.use(express.json());

module.exports = app;
```

### Start the Server

```javascript
const app = require('./src/app');

app.listen(3000, () => {
    console.log('Server running on port 3000');
});
```

Run the server:

```bash
node server.js
```

---

## 🔗 5. API & REST API

### API
**API (Application Programming Interface)** allows two software applications to communicate with each other.

### REST API
A REST API follows REST architectural principles and uses HTTP methods to perform operations on resources.

Example:

| Endpoint | Method | Operation |
|---|---|---|
| `/notes` | GET | Fetch all notes |
| `/notes` | POST | Create a note |
| `/notes/:id` | PATCH | Update a note |
| `/notes/:id` | DELETE | Delete a note |

---

## 🧪 6. Postman

**Postman** is a tool used to test APIs by sending HTTP requests.

Steps:
1. Select the HTTP method.
2. Enter the API URL.
3. For POST/PATCH, select `Body → raw → JSON`.
4. Send the request.
5. Check the response and status code.

---

## ⚙️ 7. Middleware

**Middleware** is a function that executes during the request-response cycle.

It has access to:

- `req` → Request
- `res` → Response
- `next` → Pass control to the next middleware

### Example: Built-in Middleware

```javascript
app.use(express.json());
```

Parses incoming JSON request bodies.

### Create Custom Middleware

```javascript
const loggerMiddleware = (req, res, next) => {
    console.log(req.method, req.url);

    next();
};

app.use(loggerMiddleware);
```

> [!IMPORTANT]
> Call `next()` to pass control to the next middleware or route handler, unless you are ending the response.

---


