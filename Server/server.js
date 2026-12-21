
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
server.post("/books", (req, res) => {
 
 let db;
  try{
 
  const bookTitle = req.body.bookTitle;
  const bookAuthor =req.body.bookAuthor;
  const bookGenre = req.body.bookGenre;
  const bookRating= req.body.bookRating ?? null;
  const bookStatusSet = req.body.bookStatusSet;

  // kontrollerar att bookTitel, bookAuthor, bookGenre och bookStatus finns, annars felkod 422.
  if (!bookTitle || !bookAuthor || !bookGenre || !bookStatusSet){
    return res.status(422).send({ error: "Saknas indata" });
    }

  db = new Database ("./books.db");
  const newBook = {
    bookTitle,
    bookAuthor,
    bookGenre,
    bookRating,
    bookStatusSet

  };
  //koden som spara ner det till databasen
  newBook.id = db.prepare('INSERT INTO books (bookTitle,bookAuthor,bookGenre,bookRating,bookStatusSet) VALUES (@bookTitle,@bookAuthor,@bookGenre,@bookRating, @bookStatusSet)')
     .run(newBook).lastInsertRowid;   
  // db.close();
  res.status(201).send(newBook);
}catch(error){
  // db.close();
  console.error(error);
  res.status(500).send({error: 'oväntat fel'});
}finally {
    if (db) db.close(); 
  }

});

/* Ska en endpoint för att hämta alla böcker GET */
server.get('/books', (req, res) => {
    const db = new Database ("./books.db");
    const books = db.prepare('SELECT * from books').all();
    db.close();
    res.send(books);
    
});

/* Skapa en endpoint för att hämta EN bok */
server.get("/books/:id", (req, res) => {
  const getId = req.params.id;
  const db = new Database ("./books.db");
 const book = db.prepare('SELECT * FROM books WHERE id = ?').get(getId);
 db.close();

  if (!book) {
    return res.status(404).json({ error: "finner inget id" });
  }

  res.status(200).send(book);
});

/* Ska en endpoint för att Ändra en bok PUT */
server.put("/books/:id", (req,res) =>{
  const id = req.body.id;
  const bookTitle = req.body.bookTitle;
  const bookAuthor =req.body.bookAuthor;
  const bookGenre = req.body.bookGenre;
  const bookRating= req.body.bookRating ?? null;
  const bookStatusSet = req.body.bookStatusSet;
 
  if ( !id || !bookTitle || !bookAuthor || !bookGenre || !bookStatusSet){
    return res.status(422).send({ error: "Saknas indata" });
    }

  const changedBook ={
    id,
    bookTitle,
    bookAuthor,
    bookGenre,
    bookRating,
    bookStatusSet

  }
    

  const db = new Database("./books.db")
  const changes = 
  db.prepare(`
    UPDATE books
    SET bookTitle = @bookTitle,
        bookAuthor = @bookAuthor,
        bookGenre = @bookGenre,
        bookRating = @bookRating,
        bookStatusSet = @bookStatusSet
    WHERE id = @id `).run(changedBook);
   db.close();
   if (changes.changes === 0) {
    return res.status(404).json({ error: "finner inget id" });
  }
  res.status(200).send(changedBook);
});

/* Ska en endpoint för att Ta bort en bok DELETE */
server.delete('/books/:id', (req, res) => {
    const id =req.params.id;
    const db = new Database ("./books.db");

    const book = db.prepare('SELECT * FROM books WHERE id = ?').get(id);

    if (!book) {
    db.close();
    return res.status(404).json({ error: "finner inget id" });
    }

  db.prepare('DELETE from books WHERE id= ?').run(id);
  db.close();
  res.status(200).send(book); 
   
});




