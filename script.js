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
  for(let i = 0; i < this.books.length; i++){
    let book = this.books[i];
     if( book.id == id){
        return book;
     }
  }
return undefined;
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
    /*
    displayEach(){
    this.books.forEach(book => {
        console.log(`"${book.title}" by ${book.author} (${book.page} pages)`);
        console.log(`Status: ${book.read}`);
        console.log("Toggle Read Status");
        console.log("Remove");
        })

removeBook(id){        this.books = this.books.filter(book => book.id !== id);
    }
toggleReadStatus(id){
        const book = this.books.find(book => book.id === id);
        if (book) {
            book.read = book.read === 'read' ? 'not-read' : 'read';
        }
    }
    
}
    */


/*
  Books {
        title:   max,
        author:  pit-bull,
        read:    not-read,
        
   }




library {
book: [ 
 Books  {
 title: 'max',
  author: 'pit-bull',
  read: 'not-read',
  page: 310,
  available: true,
  id: 'b64982f8-14dd-4260-b111-5f6505913940'
}
   Books {
  title: 'The Hobbit',
  author: 'J.R.R. Tolkien',
  read: 'not-read',
  page: 328,
  available: true,
  id: '88214204-2c1a-4603-8947-9f9800db2a18'
} 
  Books {
  title: '1984',
  author: 'George Orwell',
  read: 'read',
  page: 180,
  available: true,
  id: '1634eb7d-8fe5-491e-9742-0d6f6fdd9eaa'
}
   Books {
  title: 'The Great Gatsby',
  author: 'F. Scott Fitzgerald',
  read: 'read',
  page: 281,
  available: true,
  id: '9b27a641-9ca9-4811-88e9-01abc5184d19'
}
   Books {
  title: 'To Kill a Mockingbird',
  author: ' Mary Shelley ',
  read: 'read',
  page: 280,
  available: true,
  id: '34aea283-cff2-4abe-8703-8172ed398991'
}
        ]
}
*/
const b1 = new Books('max','pit-bull','not-read',310);

const b2 = new Books('The Hobbit','J.R.R. Tolkien','not-read',328);
const b3 = new Books('1984','George Orwell','read',180);
const b4 = new Books('The Great Gatsby','F. Scott Fitzgerald','read',281);
const b5 = new Books('To Kill a Mockingbird',' Mary Shelley ','read',280);

//console.log('\n',b1,b2,b3,b4,b5);
const l1 = new Library();
//l1.addBook(b1);
l1.addBook(b2);
l1.addBook(b3);
l1.addBook(b4);
l1.addBook(b5);
l1.displayEach();
//l1.bookIsAvailable("the hobbit")
console.log(l1.getBookById(b5.id));
console.table('\n',l1.displayEach());
//console.table(l1.bookIsAvailable(b5));
/*

"The Hobbit" by J.R.R. Tolkien (310 pages)
Status: read

Toggle Read Status
Remove
"1984" by George Orwell (328 pages)
Status: read

Toggle Read Status
Remove
"The Great Gatsby" by F. Scott Fitzgerald (180 pages)
Status: not-read

Toggle Read Status
Remove
"To Kill a Mockingbird" by Harper Lee (281 pages)
Status: read

Toggle Read Status
Remove
"Frankenstein" by Mary Shelley (280 pages)

*/

console.log(l1.getBookById(b5.id));
