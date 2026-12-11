// Створіть масив об'єктів users де обєкти мають довільні властивості 
// (наприклад, name, email, age, тощо).
// Використовуючи цикл for...of, переберіть всі елементи масиву та виведіть їхні значення в консоль.
// Зробіть деструктуризацію в циклі

const users = [
    {name: "Leaonard", email: "somemail@example.com", age: 25},
    {name: "Penny", email: "somemail123@example.com", age: 27},
    {name: "Hovard", email: "somemail456@example.com", age: 26},
    {name: "Bernadette", email: "somemail789@example.com", age: 24},
]


for (const {name, email, age} of users){
    console.log (`User data: ${name}, ${age}, ${email}`)
}