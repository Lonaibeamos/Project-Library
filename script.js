//let crypto = require('crypto');
class Books{
    constructor(title, author, read,pages){
        this.title = title;
        this.author = author;
        this.read = read;
        this.page = pages;
        this.available = true;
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

const newbtn = document.createElement('button');
newbtn.classList = "newbtn";
newbtn.textContent = "New Book";
newbtn.style.cssText = 'background: white; color: black; box-shadow: 0.5px -0.5px 1px grey';


const form = document.createElement('form');

const l = new


document.querySelector('body').appendChild(newbtn);