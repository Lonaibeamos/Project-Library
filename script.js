let myLibrary = [];

// 📘 Book Constructor
function Book(author, title, pages, read) {
  this.author = author;
  this.title = title;
  this.pages = pages;
  this.read = read;
  this.id = crypto.randomUUID();
}

// 🔄 Toggle read status via Prototype
Book.prototype.toggle = function () {
  this.read = this.read === "read" ? "not-read" : "read";
};

// ➕ Add book to array
function addBookToLibrary(author, title, pages, read) {
  const book = new Book(author, title, pages, read);
  myLibrary.push(book);
}

// 📚 ADDING 5 DEFAULT BOOKS
addBookToLibrary("J.R.R. Tolkien", "The Hobbit", 310, "read");
addBookToLibrary("George Orwell", "1984", 328, "read");
addBookToLibrary("F. Scott Fitzgerald", "The Great Gatsby", 180, "not-read");
addBookToLibrary("Harper Lee", "To Kill a Mockingbird", 281, "read");
addBookToLibrary("Mary Shelley", "Frankenstein", 280, "not-read");

// 🧱 UI Global Elements
const div1 = document.createElement("div"); 
const div2 = document.createElement("div"); 
const ul = document.createElement("ul");

div2.appendChild(ul);
document.body.append(div1, div2);

// 🖥️ Display logic
function displayBook() {
  ul.textContent = ""; 

  myLibrary.forEach((book) => {
    const li = document.createElement("li");
    
    const info = document.createElement("span");
    info.textContent = `"${book.title}" by ${book.author} (${book.pages} pages)`;
    
    const statusText = document.createElement("p");
    statusText.textContent = `Status: ${book.read}`;
    statusText.style.fontStyle = "italic";
    statusText.style.color = book.read === "read" ? "#4caf50" : "#ff9800";

    // ❌ Remove button
    const removebtn = document.createElement("button");
    removebtn.textContent = "Remove";
    removebtn.style.background = "#e53935";
    removebtn.addEventListener("click", () => {
      myLibrary = myLibrary.filter((val) => val.id !== book.id);
      displayBook();
    });

    // 🔄 Toggle button
    const toggleBtn = document.createElement("button");
    toggleBtn.textContent = "Toggle Read Status";
    toggleBtn.style.background = "#03a9f4";
    toggleBtn.addEventListener("click", () => {
      book.toggle();
      displayBook();
    });

    li.append(info, statusText, toggleBtn, removebtn);
    ul.appendChild(li);
  });
}

// 🔘 "New Book" Button
const btn = document.createElement("button");
btn.textContent = "+ Add New Book";
btn.className = "main-add-btn";
document.body.prepend(btn);

btn.addEventListener("click", createForm);

// 📝 Form Creation Logic
function createForm() {
  if (document.querySelector("form")) return;

  const form = document.createElement("form");

  const title = document.createElement("input");
  title.placeholder = "Book Title";
  title.required = true;

  const author = document.createElement("input");
  author.placeholder = "Author Name";
  author.required = true;

  const pages = document.createElement("input");
  pages.type = "number";
  pages.placeholder = "Page Count";

  const label = document.createElement("label");
  label.textContent = " Completed? ";
  const read = document.createElement("input");
  read.type = "checkbox";
  label.appendChild(read);

  const submitbtn = document.createElement("button");
  submitbtn.textContent = "Save to Library";
  submitbtn.type = "submit";

  form.append(title, author, pages, label, submitbtn);
  div1.appendChild(form);

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    
    addBookToLibrary(
      author.value,
      title.value,
      pages.value || 0,
      read.checked ? "read" : "not-read"
    );

    displayBook();
    form.remove(); 
  });
}

// 🚀 INITIAL RENDER
// This ensures the 5 default books show up immediately when the page loads
displayBook();