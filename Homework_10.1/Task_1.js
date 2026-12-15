// Створіть клас "Книга" (Book) з властивостями, такими як "назва", "автор" і "рік видання". 
// Додайте метод до класу Book, який буде виводити повний опис книги наприклад printInfo. 
// Створіть кілька об'єктів цього класу та викличте printInfo для кожного екземпляру.

import {Book} from "./Book.js";
import { ebookOne } from "./EBook.js";
import { EBook } from "./EBook.js";

export const bookOne = new Book ("Murder on the Orient Express", "Agatha Christie", 1934);
export const bookTwo = new Book ("The Woman in Cabin 10", "Ruth Ware", 2016);
export const bookThree = new Book ("The Hound of the Baskervilles", "Arthur Conan Doyle", 1902);

bookOne.printInfo();
bookTwo.printInfo();
bookThree.printInfo();

console.log (Book.findOldestBook ([bookOne, bookTwo, bookThree, ebookOne]).title);
EBook.booksWithFormat(bookOne, "EPUB").printInfo();

