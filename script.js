class Books{
    constructor(title, author, read){
        this.title = title;
        this.author = author;
        this.read = read;
     //   console.log(Books === Books.prototype.constructor)
        //this.available = true;
    }
}


class Library{
    constructor(){
        this.book = [];
    }
addBook(book){
        this.book.push(book);
    }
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
const b1 = new Books('max','pit-bull','not-read');
console.log('\n',b1);

const l1 = new Library();
l1.addBook(b1)

console.log('\n',l1);
