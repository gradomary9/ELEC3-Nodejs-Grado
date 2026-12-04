# ELEC 3 - Node.js

- **Name** Mary Grado
- **Section** IV-BASIT C

## Set 1

| Activity | Description |
| --- | --- |
| [N1 - Project Setup and Package Management](set1/n1-setup/) | Sets up an npm project with a start script, a runtime dependency, and a development dependency. |
| [N2 - Modular Calculator](set1/n2-calculator/) | Runs five operations from the command line using CommonJS modules. |
| [N3 - File Manager](set1/n3-file-manager/) | Creates, reads, appends to, deletes, and lists text files using fs and path. |

### N1 - Project Setup and Package Management

From the repository root, run:

```powershell
cd set1/n1-setup
npm.cmd install
npm.cmd start
```

The project uses Day.js to print a timestamp. Nodemon is installed as a development dependency. See [N1_answers.docx](set1/n1-setup/N1_answers.docx) for the package field explanations.

![Node.js and npm versions](set1/n1-setup/screenshots/n1-versions.png)

![N1 package.json with the author, start script, and dependencies](set1/n1-setup/screenshots/n1-package-json.png)

![Mary Grado's N1 program running with npm start](set1/n1-setup/screenshots/n1-npm-start.png)

### N2 - Modular Calculator

From the repository root, run:

```powershell
cd set1/n2-calculator
node index.js add 12 8
node index.js subtract 12 8
node index.js multiply 6 7
node index.js divide 20 4
node index.js average 80 90 100
```

Try division by zero with `node index.js divide 10 0` and an unknown operation with `node index.js power 2 3`.

![N2 terminal run showing all five calculator operations and both error messages](set1/n2-calculator/screenshots/n2-operations-errors.png)

### N3 - File Manager

From the repository root, run:

```powershell
cd set1/n3-file-manager
node index.js list
node index.js create example.txt "Example text"
node index.js read example.txt
node index.js update example.txt "More text"
node index.js delete example.txt
```

The files folder contains the three text files produced in the sample run. The list command shows each full path, file name, extension, and contents.

![N3 creating, reading, and updating text files](set1/n3-file-manager/screenshots/n3-create-read-update.png)

![N3 deleting a temporary file and listing the three sample files](set1/n3-file-manager/screenshots/n3-delete-list.png)

## Set 2

| Activity | Description |
| --- | --- |
| [N4 - Basic HTTP Server](set2/n4-server/) | Serves three HTML pages and an HTTP 404 page using the built-in http module. |
| [N5 - REST-style API](set2/n5-api/) | Lists, creates, updates, and deletes books through JSON HTTP endpoints. |
| [N6 - Middleware and API Testing](set2/n6-middleware/) | Adds timestamped request logging and a shared JSON response header to the Books API. |

### N4 - Basic HTTP Server

From the repository root, run:

```powershell
node set2/n4-server/index.js
```

Visit [Home](http://127.0.0.1:8000/), [About](http://127.0.0.1:8000/about), [Contact](http://127.0.0.1:8000/contact), or [a missing page](http://127.0.0.1:8000/missing).

![N4 Home page with name and section](set2/n4-server/screenshots/n4-home.png)

![N4 About page](set2/n4-server/screenshots/n4-about.png)

![N4 Contact page](set2/n4-server/screenshots/n4-contact.png)

![N4 Page not found response](set2/n4-server/screenshots/n4-404.png)

### N5 - REST-style Books API

From the repository root, run:

```powershell
node set2/n5-api/index.js
```

The server listens on port 8001. See the [N5 endpoint README](set2/n5-api/README.md) for request bodies and status codes.

![N5 Postman request and 201 Created response for a new book](set2/n5-api/screenshots/n5-api-results.png)

### N6 - Middleware and API Testing

From the repository root, run:

```powershell
node set2/n6-middleware/index.js
```

The server listens on port 8002. See the [N6 endpoint README](set2/n6-middleware/README.md) and [middleware answers](set2/n6-middleware/N6_answers.docx).

![N6 Postman response listing all books](set2/n6-middleware/screenshots/n6-get-all.png)

![N6 Postman response showing one book](set2/n6-middleware/screenshots/n6-get-one.png)

![N6 Postman response showing a created book](set2/n6-middleware/screenshots/n6-post.png)

![N6 Postman response showing an updated book](set2/n6-middleware/screenshots/n6-put.png)

![N6 successful deletion with all five timestamped request logs in the terminal](set2/n6-middleware/screenshots/n6-delete.png)
