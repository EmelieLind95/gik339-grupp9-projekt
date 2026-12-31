const bookFormElement = document.querySelector("#bookForm"); //hämtar formuläret för att fylla i bokdata
const addBookButtonElement = document.querySelector("#addBookButton");
bookFormElement.addEventListener("submit", handleSubmit); //koppla en eventlyssnare till formuläret
addBookButtonElement.addEventListener("click", () => showBookForm());
const popUpMessage = document.getElementById("popUpMessage");
console.log(popUpMessage);

const genreColors={
  Fantasy:"bg-green-500 text-white",
  crime:"bg-amber-400 text-amber-950",
  fiction:"bg-rose-200 text-rose-900",
  adventure:"bg-red-500 text-white"
};
const genreNames ={
  Fantasy:"Fantasy",
  crime:"Deckare",
  fiction:"Roman",
  adventure:"Äventyr"
}

const genreUnderlineColors ={
  Fantasy:"decoration-green-500",
  crime:"decoration-amber-400",
  fiction:"decoration-rose-400",
  adventure:"decoration-red-500"
}

const bookStatusInfo ={
  wantToRead: "Vill läsa",
  currentlyReading: "Läser",
  read: "Läst",
}
function showMessage(message){
  popUpMessage.textContent=message;
  popUpMessage.classList.remove("hidden");
  setTimeout(hideMessage, 3000)

}
// showMessage("boken har lagts till");
function hideMessage(){
  popUpMessage.classList.add("hidden");

}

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
    id: bookId,
    bookTitle,
    bookAuthor,
    bookGenre,
    bookStatus,
    bookRating,
  };

  console.log(bookObject);
  // fetch("http://localhost:3000/books", {
  //   method: "POST",
  //   body: JSON.stringify(bookObject),
  //   headers: {
  //     "Content-Type": "Application/json",
  //   },
  // });

  if (bookId) {
    fetch(`http://localhost:3000/books`, {
      method: "PUT",
      body: JSON.stringify(bookObject),
      headers: {
        "Content-Type": "Application/json",
      },
    }).then(() => {
      renderBooks();
      resetForm();
      //showBookForm(bookId);
      showMessage("Boken har uppdaterats");
    });
  } else {
    fetch("http://localhost:3000/books", {
      method: "POST",
      body: JSON.stringify(bookObject),
      headers: {
        "Content-Type": "Application/json",
      },
    })
      .then((result) => result.json())
      .then((newBook) => {
        renderBooks();
        resetForm();
        showMessage("Boken har lagts till");
      });
  }
}

function resetForm() {
  bookFormElement.reset();
  bookFormElement.bookId.value = "";
  bookFormElement.classList.add("hidden");
  divBookInfo.innerHTML = "";
}
function addStars(book) {
  if (book.bookRating === 1) {
    return (bookStarRating = "⭐");
  }
  if (book.bookRating === 2) {
    return (bookStarRating = "⭐⭐");
  }
  if (book.bookRating === 3) {
    return (bookStarRating = "⭐⭐⭐");
  }
  if (book.bookRating === 4) {
    return (bookStarRating = "⭐⭐⭐⭐");
  }
  if (book.bookRating === 5) {
    return (bookStarRating = "⭐⭐⭐⭐⭐");
  }
}

function showBookInfo(id) {
  const divBookInfo = document.getElementById("divBookInfo");
  const book = books.find((book) => Number(book.id) === Number(id));
  console.log(book);

  if (book !== undefined && book !== null) {

    divBookInfo.classList.remove("hidden");
    divBookInfo.innerHTML = `<div class='book-details-header underline text-center'>Bokinformation</div> 
    <div><h3 class="font-bold text-cyan-800 p-[1rem] text-center p-[1rem] dark:text-cyan-200">${book.bookTitle} </h3> </div>
      <div>
        <p class="p-[0.5rem] text-center">Skriven av: ${book.bookAuthor}</p>
        <p class="p-[0.5rem] text-center">Genre: <span class="${genreColors[book.bookGenre]} px-3 py-1 rounded-full">${genreNames[book.bookGenre]}</span></p>
        <p class="p-[0.5rem] text-center">Status: <span class="p-[0.5rem] text-center"> ${bookStatusInfo[book.bookStatus]}</span></p>
        <p class="p-[0.5rem] text-center"">Betyg: ${addStars(book)}</p>
      </div>
      <div class="flex justify-center gap-[0.5rem] p-[1rem]">
        <button type="button" id="editBookDetails" class="bg-indigo-500 p-[0.5rem] rounded-xl hover:bg-orange-400 text-black" >Redigera</button>
        <button type="button" id="deleteBookButton" class="bg-rose-500 p-[0.5rem] rounded-xl hover:bg-orange-400 text-black" >Radera</button>
      </div>
      `;
      
    const deleteBookButtonElement = document.querySelector("#deleteBookButton");
    deleteBookButtonElement.addEventListener("click", () =>
      deleteBook(book.id),
    );
    const editButtonElement = document.querySelector("#editBookDetails");
    editButtonElement.addEventListener("click", () => {
      divBookInfo.classList.add("hidden");
      showBookForm(book.id);
      const bookForm = document.getElementById('bookForm');
      bookForm.scrollIntoView()
    });
    divBookInfo.scrollIntoView();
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
  document.getElementById("formContainer").classList.remove("hidden");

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

  // document.getElementById("formContainer").classList.remove("hidden");
}

function hideBookForm() {
  bookFormElement.classList.add("hidden");
}

function deleteBook(id) {
  fetch(`http://localhost:3000/books/${id}`, {
    method: "DELETE",
  }).then((response) => {
    if (response.ok) {
      renderBooks();
      showMessage("Boken har tagits bort");
    } else {
      showMessage("Boken kunde inte tas bort");
    }
  });
  
  // .then(renderBooks);
  // showMessage("Boken har tagits bort");
}
