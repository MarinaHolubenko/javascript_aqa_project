// Створіть функцію яка приймає два параметри: width і height.
// Усередині функції обчисліть площу прямокутника, перемноживши width на height 
// та поверніть результат з функції.
// Викличте вашу функцію з аргументами (наприклад 5 і 10 і виведіть результат 
// (площу прямокутника) в консоль.
// Реалізуйте функцію трьома способами (function declaration, function expression, arrow function) 


// Function Declaration

function сalculateRectangularSquare (rectangularWidth, rectangularHeight){
  return (rectangularWidth * rectangularHeight);
}

console.log (`Square of rectangular 1 is ${сalculateRectangularSquare(5, 10)}`);

//Function Expression
const сalculateRectangularSquareFunctionExpression = function (width, height){
  return (width * height);
}

console.log (`Square of rectangular 2 is ${сalculateRectangularSquareFunctionExpression(7,3)}`);


//Arrow Function
const сalculateRectangularSquareArrowFunction = (widthOfRectangular, heightOfRectangular) => {
  return widthOfRectangular * heightOfRectangular
};

console.log (`Square of rectangular 3 is ${сalculateRectangularSquareArrowFunction(5, 8)}`);
