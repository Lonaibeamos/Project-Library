//let crypto = require('crypto');
class Books{
    constructor(author,title, read,pages){
        this.title = title;
        this.author = author;
        this.read = read;
        this.page = pages;
        this.id = crypto.randomUUID();
    }
}


class Library{
    constructor(){
        this.books = [];
       // book;
    }
addBook(book){
        this.books.push(book);
    }
removeBook(id){
    this.books = this.books.filter(book => book.id !== id);
}
toggleRead(id){
const book = this.books.find(Book => Book.id == id);
if(!book){
   console.log("book unavailable");
   return;
}

    book.read = book.read === "read" ? "not-read" : "read";
//book.available = true;
}
getBookById(id){
    const book = this.books;
    return book.find(books => {
return books.id === id
    });
}
seeBookById(id){
    const book = this.books;
     book.filter(books => {
return books.id === id
    });
}
displayEach(){
   this.books.forEach( book => {
    console.log('\n');
  console.log(`${book.title} by ${book.author}`);
  console.log(`id: ${book.id}`);
  console.log(`Status: ${book.read}`);
  console.log(`page: ${book.page}`);
  //console.log(`Availabile: ${book.available}`);
      console.log('\n');

   
});

}
}



const b1 = new Books('max','pit-bull','not-read',310);

const b2 = new Books('The Hobbit','J.R.R. Tolkien','not-read',328);
const b3 = new Books('1984','George Orwell','read',180);
const b4 = new Books('The Great Gatsby','F. Scott Fitzgerald','read',281);
const b5 = new Books('To Kill a Mockingbird',' Mary Shelley ','read',280);

const l1 = new Library();
//console.log(b1);
l1.addBook(b2);
l1.addBook(b3);
l1.addBook(b4);
l1.addBook(b5);
console.log(l1);

l1.displayEach();
console.log(l1.getBookById(b5.id));
console.table('\n',l1.displayEach());
console.log(l1.getBookById(b4.id));


// Grab DOM
const newbtn = document.querySelector("#newbtn");
const form = document.querySelector('form');
const submitbtn = document.querySelector('#submitbtn');
const author = document.querySelector('#author');
const title = document.querySelector('#title');
const reads = document.querySelector('#read');
const pages = document.querySelector('#pages')
const last = document.querySelector('.last');

last.style.cssText = "background: blue; color: white; padding: 10px; margin-top: 20px; border-radius: 5px; width: 200px ";

const input = document.querySelectorAll('input');
//important source code
const library = new Library();


form.style.display = "none";

newbtn.addEventListener('click',() => {
    let fontDisplay = form.style.display;
    form.style.display = fontDisplay == "none" ? "grid" : "none";
    newbtn.textContent = form.style.display === 'none' ? 'New Book' : 'Close Book'
});


submitbtn.addEventListener('click',(e) => {
    e.preventDefault();

    const book = new Books(
author.value,title.value,reads.checked,pages.value
);
library.addBook(book);
renderUI();
})

function renderUI(){
            last.textContent = "";

    library.books.forEach(book => {
        const ul = document.createElement('ul');
        const li = document.createElement('li');
        li.textContent = 
        `${book.title} by ${book.author}
        pages: ${book.page}
        status: ${book.read ? "read" : "Not-read"} `;
        ul.appendChild(li);
        last.append(ul)
    })
}



//renderUI();

