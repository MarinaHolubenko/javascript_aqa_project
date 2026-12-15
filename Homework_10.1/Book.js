

export class Book {
    #title;
    #author;
    #year;

    constructor (title, author, year){
        this.#title = title;
        this.#author = author;
        this.#year = year
    }

    get title (){
        return this.#title;
    }

    get author (){
        return this.#author;
    }

    get year (){
        return this.#year;
    }

    set title (name) {
        if (typeof (name) !== "string"){
            throw new Error ("Book title can be only a string.")
        }
        this.#title = name;
    }

    set author (authorName) {
        if (typeof (authorName) !== "string"){
            throw new Error ("Book author can be only a string.")
        }
        this.#author = authorName;
    }

    set year (value) {
        if (typeof (value) !== "number"){
            throw new Error ("This field accepts only numbers.")
        }
        this.#year = value;
    }
    
    
    printInfo () {
        console.log (`Detailed info of the book: the book ${this.#title} was written by ${this.#author} in ${this.#year}.`)
    }

    static findOldestBook (array) {
        let oldestBook = array[0];
        array.forEach((book) => {
            if (book.year < oldestBook.year){
                oldestBook = book;
            }
        }) 
        return oldestBook;
    }
}


