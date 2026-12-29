const applicationTitle = (document.querySelector("title").textContent =
  "Min Boklista");
const books = [];
const h2Div = document.createElement("div");
h2Div.classList.add("grid", "grid-row-4");
document.body.insertAdjacentElement("beforeend", h2Div);

const h2 = document.createElement("h2");
h2.textContent = applicationTitle;
h2.classList.add(
  "mb-4",
  "text-[2rem]",
  "text-taupe-200",
  "text-center",
  "block-min",
  "w-2x1",
  'pt-[3rem]',
  'mt-[2rem]',
  // 'underline',
  // 'decoration-orange-400',
  // 'decoration-[0.5rem]'
  // "overflow-hidden",
);
h2Div.insertAdjacentElement("afterbegin", h2);

//wrapper och en lista per status
const wrapper = document.createElement("div");
wrapper.classList.add(
  "grid", 
  "lg:grid-cols-3", 
  "gap-1", 
  "shadow-lg",
  'items-start');
document.body.insertAdjacentElement("beforeend", wrapper);

// const bookStatuses =["wantToRead", "currentlyReading", "read"];
// //Här behöver man lägga in i loopen rubriker kopplade till varje status. så man lägger rubrikerna i en array också.
// //skapa column
// bookStatuses.forEach((bookStatus) =>{
//   const ul = document.createElement("ul");
//   ul.id = `bookList${bookStatus}`;
//   ul.classList.add(
//     "my-[1.5rem]",
//     "mr-[2rem]",
//     "ml-[2rem]",
//     "overflow-hidden",
//   'mb-[4rem]');
//   wrapper.insertAdjacentElement("beforeend", ul);

// });

const bookStatuses = ["wantToRead", "currentlyReading", "read"];
const headingsList = {
  wantToRead: "Vill läsa",
  currentlyReading: "Läser",
  read: "Lästa",
};

bookStatuses.forEach((bookStatus) => {
  const bookColumn = document.createElement("div");
  const h2 = document.createElement("h2");
  h2.textContent = headingsList[bookStatus];
  h2.classList.add(
    'font-bold',
    "text-2xl",  
    "font-sans","italic" ,
    "text-taupe-200",
    "text-center", 
    "mt-[1.5rem]",
    'underline',
    'decoration-orange-400',
    'decoration-[0.5rem]'
  );

  const ul = document.createElement("ul");
  ul.id = `bookList${bookStatus}`;
  ul.classList.add(
    "my-[1.5rem]",
    "mr-[2rem]",
    "ml-[2rem]",
    "overflow-hidden"
  );

  bookColumn.insertAdjacentElement("beforeend", h2);
  bookColumn.insertAdjacentElement("beforeend", ul);
  wrapper.insertAdjacentElement("beforeend", bookColumn);
});
// const tempList = document.createElement("ul");
// tempList.id = "tempList";
// tempList.classList.add('rounded-md');
// document.body.insertAdjacentElement("beforeend", tempList);

// const books = [
//   {
//     id: 1,
//     bookTitle: "Normal People",
//     author: "Sally Rooney",
//     bookGenre: "Romantik",
//   },
//   {
//     id: 2,
//     bookTitle: "Dune",
//     author: "Frank Herbert",
//     bookGenre: "Science-fiction",
//   },
//   {
//     id: 3,
//     bookTitle: "Lilla Fröken Astrid",
//     author: "Carina Danils",
//     bookGenre: "Historia",
//   },
//   {
//     id: 4,
//     bookTitle: "Against Empathy",
//     author: "Paul Bloom",
//     bookGenre: "Psykologi",
//   },
//   {
//     id: 5,
//     bookTitle: "Just kids",
//     author: "Patti Smith",
//     bookGenre: "Biografi",
//   },
//   {
//     id: 6,
//     bookTitle: "The Black Raven",
//     author: "Katherine Kerr",
//     bookGenre: "Fantasy",
//   },
//   {
//     id: 7,
//     bookTitle: "My brilliant friend",
//     author: "Elena Ferrante",
//     bookGenre: "Roman",
//   },
//   {
//     id: 8,
//     bookTitle: "The Summer Tree",
//     author: "Guy Gavriel Kay",
//     bookGenre: "Fantasy",
//   },
//   {
//     id: 9,
//     bookTitle: "Sharp Objects",
//     author: "Gillian Flynn",
//     bookGenre: "Deckare",
//   },
//   {
//     id: 10,
//     bookTitle: "The Good Daughter",
//     author: "Karin Slaughter",
//     bookGenre: "Deckare",
//   },
// ];

//Hämtar alla böcker från backend
async function renderBooks() {
  const response = await fetch("http://localhost:3000/books");
  console.log("TEst" + response);
  const serverBooks = await response.json();

  //tömmer listorna på data
  books.length = 0;
  serverBooks.map((book) => books.push(book));
  bookStatuses.forEach((bookStatus) => {
    const bookLists = document.getElementById(`bookList${bookStatus}`);
    bookLists.innerHTML = "";
  });
  books.forEach((book) => {
    createBookElement(book);
    console.log(book);
  });

  return books;
}

//Skapar bookelementet och lägger det i en lista, det som syns i webbläsaren.
function createBookElement(book) {
  console.log(book.id);
  const bookElement = `
      <h3 class='h-[3rem] text-cyan-800 text-lg mb-[0.5rem]'>${book.bookTitle} </h3>
      <p class='text-cyan-800 mt-[0.5rem]'>Av: ${book.bookAuthor} </p>
      <p><span class="${genreColors[book.bookGenre]} px-3 py-1 rounded-full">${genreNames[book.bookGenre]}</span></p>`;
  // <p>${book.bookStatus}</p>
  // <p>${book.bookRating}</p>
  const li = document.createElement("li");
  li.addEventListener("click", () => showBookInfo(book.id));

  li.classList.add(
    'h-[10rem]',
    'p-4',
    "bg-cyan-100",
    "text-center",
    "hover:bg-orange-200",
    "rounded-xl",
    "border-orange-400",
    "border-7",
    'h-[9rem]'
  );

  li.insertAdjacentHTML("beforeend", bookElement);
  const list = document.getElementById(`bookList${book.bookStatus}`);
  console.log(book.bookStatus, list);
  list.insertAdjacentElement("beforeend", li);
}

renderBooks();
