let crypto = require('crypto');
class Books{
    constructor(title, author, read,pages,id){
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
        this.book = [];
       // book;
    }
addBook(book){
        this.book.push(book);
    }
removeBook(id){
    this.book = this.book.filter(book => book.id !== id);
}
bookIsAvailable(id){
const book = this.book.find(Book => Book.id == id);
if(!book){
   console.log("book unavailable");
   return;
}
if(book){
    book = book.read === "read" ? "not-read" : "read";
}
book.available = true;
}

displayEach(){

    this.book.forEach(b => b)
}

    /*
removeBook(id){        this.book = this.book.filter(book => book.id !== id);
    }
toggleReadStatus(id){
        const book = this.book.find(book => book.id === id);
        if (book) {
            book.read = book.read === 'read' ? 'not-read' : 'read';
        }
    }
    */
}


/*
  Books {
        title:   max,
        author:  pit-bull,
        read:    not-read,
        
   }




library {
book: [ 
 Books {
        title:   max,
        author:  pit-bull,
        read:    not-read,
        
   }
        ]
}
*/
const b1 = new Books('max','pit-bull','not-read',310);

const b2 = new Books('The Hobbit','J.R.R. Tolkien','not-read',328);
const b3 = new Books('1984','George Orwell','read',180);
const b4 = new Books('The Great Gatsby','F. Scott Fitzgerald','read',281);
const b5 = new Books('To Kill a Mockingbird',' Mary Shelley ','read',280);



console.log('\n',b1,b2,b3,b4,b5);
const l1 = new Library();
l1.addBook(b1);
l1.addBook(b2);
l1.addBook(b3);
l1.addBook(b4);
l1.addBook(b5);

//l1.bookIsAvailable("the hobbit")

console.log('\n',l1);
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