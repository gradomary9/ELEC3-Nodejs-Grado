# N5 - REST-style Books API

From the Node.js repository root, run `node set2/n5-api/index.js`. The API listens on `http://127.0.0.1:8001`.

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
  "title": "API Demo",
  "author": "Mary Grado"
}
```

Both fields must be nonempty. The server assigns the ID. There are three sample books on startup. Changes are stored in memory and reset when the server restarts.
