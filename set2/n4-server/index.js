/*
 * Mary Grado
 * IV-BASIT C
 * N4 - Basic HTTP Server
 * December 4, 2026
 */

const http = require("node:http");

const host = "127.0.0.1";
const port = 8000;
const pages = new Map([
    ["/", {
        title: "Home",
        heading: "Mary Grado",
        content: "<p>IV-BASIT C</p><p>Welcome to my N4 Basic HTTP Server.</p>",
    }],
    ["/about", {
        title: "About",
        heading: "About me",
        content: "<p>I'm Mary Grado, a student in IV-BASIT C. I'm learning how Node.js handles HTTP requests and serves web pages.</p>",
    }],
    ["/contact", {
        title: "Contact",
        heading: "Contact",
        content: '<p>You can find my coursework on <a href="https://github.com/gradomary9">GitHub</a>.</p>',
    }],
]);

const notFound = {
    title: "404 - Page not found",
    heading: "Page not found",
    content: '<p>HTTP 404. <a href="/">Return to the home page.</a></p>',
};

function renderPage(page) {
    return '<!doctype html>' +
        '<html lang="en"><head><meta charset="utf-8">' +
        '<meta name="viewport" content="width=device-width, initial-scale=1">' +
        '<title>' + page.title + ' | N4</title>' +
        '<style>' +
        'body{margin:0;background:#f4f7fa;color:#1e2d3d;font:1rem/1.6 system-ui,sans-serif}' +
        'nav,main,footer{max-width:42rem;margin:auto;padding:1rem 1.5rem}' +
        'nav{display:flex;gap:1rem;border-bottom:1px solid #dce4eb}' +
        'main{padding-top:2rem;padding-bottom:2rem}' +
        'h1{margin:0 0 1rem;line-height:1.15}' +
        'a{color:#174c77}' +
        'footer{border-top:1px solid #dce4eb;color:#4b5c6e}' +
        '</style></head><body>' +
        '<nav aria-label="Main navigation"><a href="/">Home</a>' +
        '<a href="/about">About</a><a href="/contact">Contact</a></nav>' +
        '<main><h1>' + page.heading + '</h1>' + page.content + '</main>' +
        '<footer>Mary Grado | IV-BASIT C</footer></body></html>';
}

const server = http.createServer((request, response) => {
    // Match only the URL path so a query string does not change the page.
    const pathname = request.url.split("?")[0];
    const page = pages.get(pathname);

    response.writeHead(page ? 200 : 404, {
        "Content-Type": "text/html; charset=utf-8",
    });
    response.end(renderPage(page || notFound));
});

server.on("error", (error) => {
    if (error.code === "EADDRINUSE") {
        console.error("Port 8000 is already in use. Stop the other server before retrying.");
    } else {
        console.error("Could not start the server: " + error.message);
    }
    process.exitCode = 1;
});

server.listen(port, host, () => {
    console.log("N4 Basic HTTP Server | Mary Grado | IV-BASIT C");
    console.log("Server running at http://" + host + ":" + port);
});
