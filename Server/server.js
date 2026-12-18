
console.log('Hej från node.js');
const express = require('express');
const Database = require('better-sqlite3')
const server = express();

server
.use(express.json())
.use(express.urlencoded({ extended: false }))
.use((req, res, next) => {
 res.header('Access-Control-Allow-Origin', '*');
 res.header('Access-Control-Allow-Methods', '*');
 res.header('Access-Control-Allow-Headers', '*');
 next();
});

server.listen(3000, () => console.log('Servern körs'));

/* Ska en endpoint för att lägga till en bok POST */
// server.post('/books', ())

/* Ska en endpoint för att hämta en bok GET */

server.get('/books', (req, res) => {
    const db = new Database ("./books.db");
    const books = db.prepare('SELECT * from books').all();
    res.send(books);
    // const serverRespons = `Du har gjort en ${req.method}--förfrågan till ${req.path}`;
    // res.send(serverRespons);
});

/* Ska en endpoint för att Ändra en bok PUT */


/* Ska en endpoint för att Ta bort en bok DELETE */
