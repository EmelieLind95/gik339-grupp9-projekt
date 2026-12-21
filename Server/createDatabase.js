const Database = require('better-sqlite3')
const db = new Database ("./books.db");

db.exec(`DROP TABLE IF EXISTS books`);

db.exec(
    `CREATE TABLE books(
     id INTEGER PRIMARY KEY AUTOINCREMENT,
     bookTitle TEXT NOT NULL,
     bookAuthor TEXT NOT NULL,
     bookGenre TEXT NOT NULL,
     bookStatusSet TEXT NOT NULL,
     bookRating  INTEGER CHECK(bookRating between 1 AND 5))`  
);
db.exec(
    `INSERT INTO books(bookTitle,bookAuthor,bookGenre,bookStatusSet,bookRating) 
     VALUES 
     ('The girl that fell','Emelie Lind', 'fiction', 'read', 1),
     ('The girl that cried to Hans Zimmer', 'Frida Danils', 'Fantasy', 'wantToRead', NULL ),
     ('How to survive Leos Lekland', 'Anna Norell', 'adventure', 'currentlyReading', NULL)`
);