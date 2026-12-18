const applicationTitle = document.querySelector("title").textContent= "Min Boklust";
const h1 = document.createElement("h1");
h1.textContent = applicationTitle; 
document.body.insertAdjacentElement("afterbegin", h1); 

h1.classList.add("text-4xl", 
"font-bold", 
"mb-4", 
"text-taupe-200",
'text-center',
'block-min',
'w-2x1');

const tempList = document.createElement("ul");

tempList.id = "tempList";

tempList.classList.add('rounded-md');

document.body.insertAdjacentElement("beforeend", tempList);

const books = [
    {
      id: 1,
      bookTitle: 'Normal People',
      author: "Sally Rooney",
      bookGenre: 'Romantik'
    },
    {
      id: 2,
      bookTitle: 'Dune',
      author: "Frank Herbert",
      bookGenre: "Science-fiction"
    },
    {
      id: 3,
      bookTitle: 'Lilla Fröken Astrid',
      author: "Carina Danils",
      bookGenre: "Historia"
    },
    {
      id: 4,
      bookTitle: 'Against Empathy',
      author: "Paul Bloom",
      bookGenre: "Psykologi"
    },
    {
      id: 5,
      bookTitle: "Just kids",
      author: "Patti Smith",
      bookGenre: "Biografi"
    },
    {
      id: 6,
      bookTitle: 'The Black Raven',
      author: "Katherine Kerr",
      bookGenre: "Fantasy"
    },
    {
      id: 7,
      bookTitle: 'My brilliant friend',
      author: "Elena Ferrante",
      bookGenre: "Roman"
    },
    {
      id: 8,
      bookTitle: "The Summer Tree",
      author: "Guy Gavriel Kay",
      bookGenre: "Fantasy"
    },
    {
      id: 9,
      bookTitle: "Sharp Objects",
      author: "Gillian Flynn",
      bookGenre: "Deckare"
    },
    { 
      id: 10, 
      bookTitle: 'The Good Daughter', 
      author: 'Karin Slaughter', 
      bookGenre: "Deckare" }
  ];

  function renderBooks(books) {
     books.forEach((book) => {
     const li = document.createElement('li');
     li.id = `book${book.id}`;

    li.classList.add(
    'p-5',
    'border-b',
    'border-purple-100',
    'flex',
    'place-content-evenly',
    'bg-cyan-100',
    'text-center'
     );

     const htmLString = `
     <h3>${book.bookTitle}</h3>
     <p>${book.author}</p>
     <p>${book.bookGenre}</p>`;
     li.insertAdjacentHTML('beforeend', htmLString);
     tempList.insertAdjacentElement('beforeend', li);
    })
}

renderBooks(books);
