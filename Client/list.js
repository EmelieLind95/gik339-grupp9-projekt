const applicationTitle = document.querySelector("title").textContent= "Min Boklista";

const h1Div = document.createElement("div");
h1Div.classList.add(
"grid",
'grid-row-4');
document.body.insertAdjacentElement("beforeend", h1Div);

const h1 = document.createElement("h1");
h1.textContent = applicationTitle; 
h1Div.insertAdjacentElement("afterbegin", h1); 

h1.classList.add("text-4xl", 
"font-bold", 
"mb-4", 
'text-9x1',
"text-taupe-200",
'text-center',
'block-min',
'w-2x1',
'p-[4rem]',
'overflow-hidden');

// const tempList = document.createElement("ul");
// tempList.id = "tempList";
// tempList.classList.add('rounded-md');
// document.body.insertAdjacentElement("beforeend", tempList);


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

  //Hover fungerar på tabellrader, div, p
  function renderBooks(books, list) {
     books.forEach((book) => {
     const li = document.createElement('li');

    li.classList.add(
    'p-5',
    'bg-cyan-100',
    'text-center',
    'hover:bg-orange-200'
     );

     const htmlString = `
      <h3>${book.bookTitle} </h3>
      <p>${book.author} </p>
      <p>${book.bookGenre}</p>`;

     li.insertAdjacentHTML("beforeend", htmlString);
     list.insertAdjacentElement("beforeend", li);
    })
}

const wrapper = document.createElement("div");
wrapper.classList.add(
"grid", 
"grid-cols-3", 
"gap-1",
'shadow-lg',
'shadow-md');
document.body.insertAdjacentElement("beforeend", wrapper);


for (let i = 1; i <= 3; i++) {
  const ul = document.createElement('ul');
  ul.id = `bookList${i}`;
  ul.classList.add(
  'my-[1.5rem]',
  'mr-[2rem]',
  'ml-[2rem]',
  'overflow-hidden',
  'rounded-xl', 
  'border-orange-400',
  'border-7'
  );
  wrapper.insertAdjacentElement("beforeend", ul);
  renderBooks(books, ul);
}


