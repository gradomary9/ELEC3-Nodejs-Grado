# N6 - Books API with Middleware

From the Node.js repository root, run `node set2/n6-middleware/index.js`. The API listens on `http://127.0.0.1:8002`.

| Method | Endpoint | Result |
| --- | --- | --- |
| GET | `/api/books` | Lists all books with `200 OK`. |
| GET | `/api/books/:id` | Returns one book with `200 OK`, or a JSON `404 Not Found` error. |
| POST | `/api/books` | Creates a book and returns it with `201 Created`. |
| PUT | `/api/books/:id` | Replaces an existing book's title and author and returns it with `200 OK`. |
| DELETE | `/api/books/:id` | Removes the book and returns a JSON confirmation with `200 OK`. |

Set the request body to raw JSON for POST and PUT:

```json
{
  "title": "Middleware Demo",
  "author": "Mary Grado"
}
```

Both fields must be nonempty. The server assigns the ID. There are three sample books on startup. Changes are stored in memory and reset when the server restarts.

## Middleware

- The logger prints a UTC timestamp, HTTP method, and requested URL.
- The JSON middleware sets the Content-Type response header to application/json.
- Both middleware functions call next() before the route handler runs.

Use Postman to send the five requests. Verify the JSON response and status for each, then check the server terminal for the matching log lines. See [N6_answers.docx](N6_answers.docx) for the explanation.
