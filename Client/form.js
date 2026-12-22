const bookFormElement = document.querySelector("#book-form"); //hämtar formuläret för att fylla i bokdata

// const bookFormTextFieldElements = document.querySelectorAll(".textfield");

// const bookFormGenreElement = document.querySelector("#bookGenre");

// const bookFormStatusRadioButtonElement =
//   document.getElementsByName("bookStatus");

// const bookFormRatingRadioButtonElement = document.getElementsByName("rating");

// const bookFormSubmittButton = document.querySelector("#addBookButton");

bookFormElement.addEventListener("submit", handleSubmit); //koppla en eventlyssnare till formuläret

function handleSubmit(e) {
  e.preventDefault();

  const bookTitle = bookFormElement.bookTitle.value;
  const bookAuthor = bookFormElement.bookAuthor.value;
  const bookGenre = bookFormElement.bookGenre.value;
  const bookStatus = bookFormElement.bookStatus.value;
  const bookRating = Number(bookFormElement.rating.value);

  console.log(bookAuthor);

  const bookObject = {
    bookTitle,
    bookAuthor,
    bookGenre,
    bookStatus,
    bookRating,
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
function showBookInfo(id){
  const divBookInfo = document.getElementById("divBookInfo");
  const book = books.find((book) => Number(book.id) === Number(id));
  console.log(book);


  // bookDetailsElement.classList.remove('hidden');
  if (book !== undefined && book !== null) {
   
    divBookInfo.innerHTML =
    `<div class='book-details-header'>Bokinformation</div> 
    <div><h3 class="font-bold text-cyan-800">${book.bookTitle} </h3> </div>
      <div>
        <p>Skriven av: ${book.bookAuthor}</p>
        <p>Genre: ${book.bookGenre}</p>
        <p>Status${book.bookStatus}</p>
        <p>Betyg: ${book.bookRating}</p>
      </div>
      <div>
        <button type="button" id="editBookDetails" class="bg-cyan-500 p-[0.5rem] rounded-xl hover:bg-orange-400" >Redigera</button>
        <button type="button" id="eraseBookButton" class="bg-rose-500 p-[0.5rem] rounded-xl hover:bg-orange-400" >Radera</button>
      </div>
      `;
  }
  
}

function showBookForm(id){
  bookFormElement.classlist.remove("hidden")
  if (id !== undefined && id !== null){
    const book=books.find((book) =>Number(book.id)===Number(id));
    document.getElementById("formTitle").textContent=`Redigera bok`

  }
  
 
}

function hideBookForm(){
  bookFormElement.classList.add("hidden");
  
}


