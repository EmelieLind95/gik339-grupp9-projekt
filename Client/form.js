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
