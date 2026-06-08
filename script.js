class Book {
  constructor(author, title, read, page) {
    this.author = author;
    this.title = title;
    this.page = page;
    this.read = read;
    this.id = crypto.randomUUID();
  }
}

class Library {
  constructor() {
    this.books = [];
  }

  addBook(book) {
    this.books.push(book);
  }

  removeBook(id) {
    this.books = this.books.filter(book => book.id !== id);
  }

  toggleStatus(id) {
    const book = this.books.find(b => b.id === id);
    if (!book) return;
    book.read = !book.read;
  }

  getBooks() {
    return this.books;
  }
}

// --- 1. SELECT ---
const library = new Library();

const newbtn = document.querySelector("#newbtn");
const form = document.querySelector("#bookform");

const author = document.querySelector("#author");
const title = document.querySelector("#title");
const pages = document.querySelector("#pages");
const read = document.querySelector("#read");

const container = document.querySelector(".last");

// --- 2. TOGGLE FORM UI ---
newbtn.addEventListener("click", () => {
  const isHidden = form.style.display === "none" || form.style.display === "";
  form.style.display = isHidden ? "flex" : "none";
  newbtn.textContent = isHidden ? "Close Book" : "New Book";
});

// --- 3. VALIDATION RULES & REACT ---
let regex = /^[a-zA-Z\s.]+$/; 

function checkValidity(){
    author.setCustomValidity("");
  if(author.validity.valueMissing || author.value === ""){
    author.setCustomValidity("Please Enter a name");
    return false;
  }
  if(author.value.trim().length === 0){
    author.setCustomValidity("spaces dont count as a name,try again!");
    return false;
  }
    let validValue = author.value.length !== 0 && regex.test(author.value);

  if(!validValue){
    author.setCustomValidity(`Enter a valid author Name (it must contain these characters${regex} )`);
    return false; 
  }
 
    return true; 
}

function isValid(value){
  if (!value){
    author.reportValidity();
  }
}

const runValidation = () => {
  let setup = checkValidity();
  isValid(setup);
  return setup; 
}

// Listen while typing
author.addEventListener('input', runValidation);


// --- 4. THE SINGLE MASTER SUBMIT GATEKEEPER ---
// REMOVED: The old "submitbtn.addEventListener('click')" is gone!
form.addEventListener('submit', (e) => {
  e.preventDefault(); // Prevents page reload
  
  // Run the check right when they try to submit
  const isFormValid = runValidation();
  
  // IF AND ONLY IF validation passes, add the book
  if (isFormValid) {
    const book = new Book(
      author.value,
      title.value,
      read.checked,
      pages.value
    );

    library.addBook(book);

    // Reset UI state cleanly
    form.reset();
    form.style.display = "none";
    newbtn.textContent = "New Book";

    renderUI();
  }
});


// --- 5. RENDER SYSTEM ---
function renderUI() {
  container.innerHTML = "";

  library.getBooks().forEach(book => {
    const card = document.createElement("div");
    card.classList.add("book-card");

    card.innerHTML = `
      <h3>${book.title}</h3>
      <p><b>Author:</b> ${book.author}</p>
      <p><b>Pages:</b> ${book.page}</p>
      <p><b>Status:</b> ${book.read ? "Read" : "Not Read"}</p>
    `;

    const toggleBtn = document.createElement("button");
    toggleBtn.textContent = "Toggle";
    toggleBtn.classList.add("toggle");

    toggleBtn.addEventListener("click", () => {
      library.toggleStatus(book.id);
      renderUI();
    });

    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove";
    removeBtn.classList.add("remove");

    removeBtn.addEventListener("click", () => {
      library.removeBook(book.id);
      renderUI();
    });

    card.append(toggleBtn, removeBtn);
    container.appendChild(card);
  });
}

// Initial pull
renderUI();