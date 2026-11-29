// Створіть функцію яка приймає два параметри: width і height.
// Усередині функції обчисліть площу прямокутника, перемноживши width на height 
// та поверніть результат з функції.
// Викличте вашу функцію з аргументами (наприклад 5 і 10 і виведіть результат 
// (площу прямокутника) в консоль.
// Реалізуйте функцію трьома способами (function declaration, function expression, arrow function) 


// Function Declaration

function CalculateRectangularSquare (rectangularWidth, rectangularHeight){
  return (rectangularWidth * rectangularHeight);
}

console.log (`Square of rectangular 1 is ${CalculateRectangularSquare(5, 10)}`);

//Function Expression
const CalculateRectangularSquareFunctionExpression = function (width, height){
  return (width * height);
}

console.log (`Square of rectangular 2 is ${CalculateRectangularSquareFunctionExpression(7,3)}`);


//Arrow Function
const CalculateRectangularSquareArrowFunction = (widthOfRectangular, heightOfRectangular) => {
  return widthOfRectangular * heightOfRectangular
};

console.log (`Square of rectangular 3 is ${CalculateRectangularSquareArrowFunction(5, 8)}`);
