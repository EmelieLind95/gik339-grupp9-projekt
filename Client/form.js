const bookFormElement = document.querySelector("#book-form"); //hämtar formuläret för att fylla i bokdata

// const bookFormTextFieldElements = document.querySelectorAll(".textfield");

// const bookFormGenreElement = document.querySelector("#bookGenre");

// const bookFormStatusRadioButtonElement =
//   document.getElementsByName("bookStatus");

// const bookFormRatingRadioButtonElement = document.getElementsByName("rating");

// const bookFormSubmittButton = document.querySelector("#addBookButton");
const addBookButton = document.querySelector(".addBookButton");
bookFormElement.addEventListener("submit", handleSubmit); //koppla en eventlyssnare till formuläret
addBookButton.addEventListener("click", () => showBookForm());

function handleSubmit(e) {
  e.preventDefault();

  const bookId = bookFormElement.bookId.value;
  const bookTitle = bookFormElement.bookTitle.value;
  const bookAuthor = bookFormElement.bookAuthor.value;
  const bookGenre = bookFormElement.bookGenre.value;
  const bookStatus = bookFormElement.bookStatus.value;
  const bookRating = Number(bookFormElement.bookRating.value);
  let bookStarRating; 
  

  console.log(bookAuthor);

  const bookObject = {
    bookId,
    bookTitle,
    bookAuthor,
    bookGenre,
    bookStatus,
    bookRating
  };

  console.log(bookObject);
  fetch("http://localhost:3000/books", {
    method: "POST",
    body: JSON.stringify(bookObject),
    headers: {
      "Content-Type": "Application/json",
    },
  });
}

function addStars(book){
    if(book.bookRating === 1){
      return bookStarRating ='⭐'} 
    if (book.bookRating === 2){
      return bookStarRating = '⭐⭐'
    }
    if(book.bookRating === 3){
      return bookStarRating = '⭐⭐⭐'
    }
    if(book.bookRating === 4){
      return bookStarRating = '⭐⭐⭐⭐'}
    if(book.bookRating === 5){
      return bookStarRating = '⭐⭐⭐⭐⭐'}};


function showBookInfo(id){
  const divBookInfo = document.getElementById("divBookInfo");
  const book = books.find((book) => Number(book.id) === Number(id));
  console.log(book);


  // bookDetailsElement.classList.remove('hidden');
  if (book !== undefined && book !== null) {

    addStars(book);
   
    divBookInfo.innerHTML =
    `<div class='book-details-header'>Bokinformation</div> 
    <div><h3 class="font-bold text-cyan-800">${book.bookTitle} </h3> </div>
      <div>
        <p>Skriven av: ${book.bookAuthor}</p>
        <p>Genre: ${book.bookGenre}</p>
        <p>Status${book.bookStatus}</p>
        <p>Betyg: ${addStars(book)}</p>
      </div>
      <div>
        <button type="button" id="editBookDetails" class="bg-cyan-500 p-[0.5rem] rounded-xl hover:bg-orange-400" >Redigera</button>
        <button type="button" id="eraseBookButton" class="bg-rose-500 p-[0.5rem] rounded-xl hover:bg-orange-400" >Radera</button>
      </div>
      `;
  }
  
}

// function showBookForm(id) {
//   bookFormElement.classlist.remove("hidden")
//   if (id !== undefined && id !== null){
//     const book=books.find((book) =>Number(book.id)===Number(id));
//     document.getElementById("formTitle").textContent=`Redigera bok`
//   }
//   if (bookId) {
//     fetch(`http://localhost:3000/users/${id}`, {
//       method: "PUT",
//       body: JSON.stringify(bookObject),
//       headers: {
//         "Content-Type": "Application/json",
//       },
//     }).then(() => {
//       renderBooks();
//       showBookForm(id);
//     });
//   } else {
//     console.log(bookObject);
//     fetch("http://localhost:3000/books", {
//       method: "POST",
//       body: JSON.stringify(bookObject),
//       headers: {
//         "Content-Type": "Application/json",
//       },
//     })
//       .then((result) => result.json())
//       .then((newBook) => {
//         renderBooks();
//         showBookForm(newBook.id);
//       });
//   }
// }


function showBookForm(id) {
  document.getElementById("form-container").classList.remove("hidden");

  if (id !== undefined && id !== null) {
    const book = books.find((book) => Number(book.id) === Number(id));
    document.getElementById("formTitle").textContent = `Redigera bok`;
    bookFormElement.bookId.value = book.id;
    bookFormElement.bookTitle.value = book.bookTitle;
    bookFormElement.bookAuthor.value = book.bookAuthor;
    bookFormElement.bookGenre.value = book.bookGenre;
    bookFormElement.bookRating.value = book.bookRating;
    bookFormElement.bookStatus.value = book.bookStatus;
  } else {
    document.getElementById("formTitle").textContent = `Lägg till bok`;
    bookFormElement.bookId.value = null;
    bookFormElement.reset();
  }

  document.getElementById("form-container").classList.remove("hidden");
}

function hideBookForm() {
  bookFormElement.classList.add("hidden");
}

function deleteBook(id) {
  fetch(`http://localhost:3000/users/${id}`, {
    method: "DELETE",
  }).then(renderBooks);
}
