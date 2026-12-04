/*
 * Mary Grado
 * IV-BASIT C
 * N6 - Middleware and API Testing
 * December 4, 2026
 */

const http = require("node:http");

const host = "127.0.0.1";
const port = 8002;
const booksPath = "/api/books";
const maxBodySize = 32 * 1024;
const books = [
    { id: 1, title: "JavaScript Basics", author: "Alex Sample" },
    { id: 2, title: "Learning HTTP", author: "Ana Sample" },
    { id: 3, title: "Node.js Guide", author: "Rene Sample" },
];
let nextId = 4;

function sendJson(response, status, data) {
    response.statusCode = status;
    response.end(JSON.stringify(data));
}

async function readBook(request) {
    const chunks = [];
    let size = 0;
    for await (const chunk of request) {
        size += chunk.length;
        if (size <= maxBodySize) {
            chunks.push(chunk);
        }
    }

    if (size > maxBodySize) {
        return { status: 413, error: "Request body is larger than 32 KB." };
    }

    let data;
    try {
        data = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    } catch {
        return { status: 400, error: "Request body must be valid JSON." };
    }

    if (typeof data?.title !== "string" || !data.title.trim() ||
        typeof data?.author !== "string" || !data.author.trim()) {
        return { status: 400, error: "title and author must be nonempty strings." };
    }

    return { book: { title: data.title.trim(), author: data.author.trim() } };
}

function methodNotAllowed(response, methods) {
    response.setHeader("Allow", methods.join(", "));
    sendJson(response, 405, { error: "Method not allowed." });
}

async function handleCollection(request, response) {
    if (request.method === "GET") {
        return sendJson(response, 200, books);
    }
    if (request.method !== "POST") {
        return methodNotAllowed(response, ["GET", "POST"]);
    }

    const input = await readBook(request);
    if (input.error) {
        return sendJson(response, input.status, { error: input.error });
    }

    // The server assigns a new ID for every successfully created book.
    const book = { id: nextId, ...input.book };
    nextId += 1;
    books.push(book);
    response.setHeader("Location", booksPath + "/" + book.id);
    return sendJson(response, 201, book);
}

async function handleItem(request, response, id) {
    if (!["GET", "PUT", "DELETE"].includes(request.method)) {
        return methodNotAllowed(response, ["GET", "PUT", "DELETE"]);
    }

    const input = request.method === "PUT" ? await readBook(request) : null;
    if (input?.error) {
        return sendJson(response, input.status, { error: input.error });
    }

    // Look up the book after reading the body so the index reflects current data.
    const index = books.findIndex((book) => book.id === id);
    if (index === -1) {
        return sendJson(response, 404, { error: "Book not found." });
    }

    if (request.method === "GET") {
        return sendJson(response, 200, books[index]);
    }
    if (request.method === "PUT") {
        books[index] = { id, ...input.book };
        return sendJson(response, 200, books[index]);
    }

    const [deleted] = books.splice(index, 1);
    return sendJson(response, 200, { message: "Book deleted.", book: deleted });
}

async function handleRequest(request, response) {
    const pathname = request.url.split("?")[0];
    if (pathname === booksPath) {
        return handleCollection(request, response);
    }

    const match = /^\/api\/books\/([1-9]\d*)$/.exec(pathname);
    if (match && Number.isSafeInteger(Number(match[1]))) {
        return handleItem(request, response, Number(match[1]));
    }

    return sendJson(response, 404, { error: "Route not found." });
}

function loggerMiddleware(request, _response, next) {
    const timestamp = new Date().toISOString();
    console.log(timestamp + " " + request.method + " " + request.url);
    return next();
}

function jsonMiddleware(_request, response, next) {
    response.setHeader("Content-Type", "application/json");
    return next();
}

const server = http.createServer((request, response) => {
    // Run both middleware functions before dispatching to the API route.
    loggerMiddleware(request, response, () =>
        jsonMiddleware(request, response, () => handleRequest(request, response))
    ).catch((error) => {
        console.error("Request failed: " + error.message);
        if (response.destroyed) {
            return;
        }
        if (response.headersSent) {
            response.destroy();
            return;
        }
        sendJson(response, 500, { error: "Internal server error." });
    });
});

server.listen(port, host, () => {
    console.log("N6 Middleware API | Mary Grado | IV-BASIT C");
    console.log("Books API running at http://" + host + ":" + port + booksPath);
});
