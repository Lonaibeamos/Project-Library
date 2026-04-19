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

// ---------------- UI ----------------

const library = new Library();

const newbtn = document.querySelector("#newbtn");
const form = document.querySelector("#bookform");
const submitbtn = document.querySelector("#submitbtn");

const author = document.querySelector("#author");
const title = document.querySelector("#title");
const pages = document.querySelector("#pages");
const read = document.querySelector("#read");

const container = document.querySelector(".last");

// toggle form
newbtn.addEventListener("click", () => {
  const isHidden = form.style.display === "none" || form.style.display === "";
  form.style.display = isHidden ? "flex" : "none";
  newbtn.textContent = isHidden ? "Close Book" : "New Book";
});

// submit book
submitbtn.addEventListener("click", (e) => {
  e.preventDefault();

  const book = new Book(
    author.value,
    title.value,
    read.checked,
    pages.value
  );

  library.addBook(book);

  form.reset();
  form.style.display = "none";
  newbtn.textContent = "New Book";

  renderUI();
});

// render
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

renderUI();