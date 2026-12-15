// В окремому файлі створіть клас "Електронна книга" (EBook), який буде успадковувати властивості та 
// методи класу Book. Додайте до класу EBook нову властивість, наприклад, "формат файлу". 
// Сторіть метод printInfo для EBook таким чином щоб друкувалась вся доступна інформація про екземляр 
// EBook (все те саме що і для Book але ще формат файлу). Створіть інстанс (екземпляр) класу EBook та 
// викличте метод printInfo

import { Book } from "./Book.js";

export class EBook extends Book {
    _fileFormat;
    constructor (title, author, year, fileFormat){
        super (title, author, year);
        this._fileFormat = fileFormat
    }

    get fileFormat (){
        return this._fileFormat;
    }

    set fileFormat (value){
        this._fileFormat = value;
    }

    static booksWithFormat (book, format) {
        return new EBook (book.title, book.author, book.year, format);
    }

    printInfo(){
        console.log (`This EBook - ${this.title} - was written by ${this.author} in ${this.year} and is available in ${this.fileFormat} format.`)
    }
}

export const ebookOne = new EBook ("Gone Girl", "Gillian Flynn", 2012, "EPUB");
ebookOne.printInfo();
