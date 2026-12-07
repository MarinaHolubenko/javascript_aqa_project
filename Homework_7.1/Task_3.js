// Створіть функцію divide, яка приймає два параметри: numerator і denominator та повертає 
// як результат виконання число отримане від ділення.
// У функції треба поділити numerator на denominator і повернути результат.
// Додайте валідацію в функції. У разі,
// якщо denominator дорівнює 0
// або хоча б один з аргументів не є числом, викиньте помилку з інформативним повідомленням,
// Викличте функцію divide з різними значеннями numerator і denominator, 
// включаючи випадок, коли denominator дорівнює 0 або один з аргументів не є числом.
// Огорніть кожен окремий виклик функції divide в try…catch.Використовуючи блок finally, 
// виведіть повідомлення "Робота завершена" в консоль, навіть якщо помилка виникла або не виникла.

function devideFn (numberOne, numberTwo){
    if (numberTwo === 0){
        throw Error ("Ділити на 0 не можна.")
    }
    if (typeof numberOne !== "number" || typeof numberTwo !== "number"){
        throw Error ("Введене значення не є числом.")
    }
    return numberOne / numberTwo;
}

try {
    const resultOfDivision = devideFn(5,0);
    console.log(`Result of division is ${resultOfDivision}`)
    } catch(error) {
        console.error(error.message)
    } finally {
        console.log("Робота завершена.")
    }

try {
    const resultOfDivision = devideFn("qwe", 7);
    console.log(`Result of division is ${resultOfDivision}`)
} catch (error){
    console.error(error.message)
} finally {
    console.log("Робота завершена.")
}

try {
    const num1 = 10;
    const num2 = 5;
    const resultOfDivision = devideFn (10,5);
    console.log(`${num1} / ${num2} is ${resultOfDivision}`)
} catch (error){
    console.error (error.message)
} finally {
    console.log("Робота завершена.")
}