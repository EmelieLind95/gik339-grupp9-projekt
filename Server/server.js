console.log("Hej från node.js");
const express = require("express");
const Database = require("better-sqlite3");
const server = express();

server
  .use(express.json())
  .use(express.urlencoded({ extended: false }))
  .use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Methods", "*");
    res.header("Access-Control-Allow-Headers", "*");
    next();
  });

server.listen(3000, () => console.log("Servern körs"));

/* Ska en endpoint för att lägga till en bok POST */
server.post("/books", (req, res) => {
  let db;
  try {
    const bookTitle = req.body.bookTitle;
    const bookAuthor = req.body.bookAuthor;
    const bookGenre = req.body.bookGenre;
    const bookRating = req.body.bookRating || null;
    const bookStatus = req.body.bookStatus;

    // kontrollerar att bookTitel, bookAuthor, bookGenre och bookStatus finns, annars felkod 422.
    if (!bookTitle || !bookAuthor || !bookGenre || !bookStatus) {
      return res.status(422).send({ error: "Saknas indata" });
    }

    db = new Database("./books.db");
    const newBook = {
      bookTitle,
      bookAuthor,
      bookGenre,
      bookRating,
      bookStatus,
    };
    //koden som spara ner det till databasen
    newBook.id = db
      .prepare(
        "INSERT INTO books (bookTitle,bookAuthor,bookGenre,bookRating,bookStatus) VALUES (@bookTitle,@bookAuthor,@bookGenre,@bookRating, @bookStatus)",
      )
      .run(newBook).lastInsertRowid;
    
    res.status(201).send(newBook);
  } catch (error) {
    
    console.error(error);
    res.status(500).send({ error: "oväntat fel" });
  } finally {
    if (db) db.close();
  }
});

/* Ska en endpoint för att hämta alla böcker GET */
server.get("/books", (req, res) => {
  let db;
  try {
    db = new Database("./books.db");
    const books = db.prepare("SELECT * from books").all();
    // db.close();
    res.send(books);
  } catch (error) {
    console.error(error)
    res.status(500).send({ error: "oväntat fel" });
  } finally {
    if (db) db.close();
  }
});

/* Skapa en endpoint för att hämta EN bok */
server.get("/books/:id", (req, res) => {
  let db;
  try {
    const getId = req.params.id;
    db = new Database("./books.db");
    const book = db.prepare("SELECT * FROM books WHERE id = ?").get(getId);

    if (!book) {
      return res.status(404).send({ error: "finner inget id" });
    }

    res.status(200).send(book);
  } catch (error) {
    console.error(error)
    res.status(500).send({ error: "oväntat fel" });
  } finally {
    if (db) db.close();
  }
});

/* Ska en endpoint för att Ändra en bok PUT */
server.put("/books", (req, res) => {
  let db;
  try {
    const id = req.body.id;
    const bookTitle = req.body.bookTitle;
    const bookAuthor = req.body.bookAuthor;
    const bookGenre = req.body.bookGenre;
    const bookRating = req.body.bookRating || null;
    const bookStatus = req.body.bookStatus;

    if (!id || !bookTitle || !bookAuthor || !bookGenre || !bookStatus) {
      return res.status(422).send({ error: "Saknas indata" });
    }

    const changedBook = {
      id,
      bookTitle,
      bookAuthor,
      bookGenre,
      bookRating,
      bookStatus,
    };

    db = new Database("./books.db");
    const changes = db
      .prepare(
        `
    UPDATE books
    SET bookTitle = @bookTitle,
        bookAuthor = @bookAuthor,
        bookGenre = @bookGenre,
        bookRating = @bookRating,
        bookStatus = @bookStatus
    WHERE id = @id `,
      )
      .run(changedBook);

    if (changes.changes === 0) {
      return res.status(404).send({ error: "finner inget id" });
    }
    res.status(200).send(changedBook);
  } catch (error) {
    console.error(error)
    res.status(500).send({ error: "oväntat fel" });
  } finally {
    if (db) db.close();
  }
});

/* Ska en endpoint för att Ta bort en bok DELETE */
server.delete("/books/:id", (req, res) => {
  let db;
  try {
    const id = req.params.id;
    db = new Database("./books.db");

    const book = db.prepare("SELECT * FROM books WHERE id = ?").get(id);

    if (!book) {
      return res.status(404).send({ error: "finner inget id" });
    }
    db.prepare("DELETE from books WHERE id= ?").run(id);

    res.status(200).send(book);
  } catch (error) {
    console.error(error)
    res.status(500).send({ error: "oväntat fel" });
  } finally {
    if (db) db.close();
  }
});
