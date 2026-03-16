// 1. Сумма двух чисел
function sumTwoNumbers(a, b) {
  // возвращаем сумму переданных чисел
  return a + b;
}


// 2. Проверка чётности
function isEven(number) {
  // число чётное, если остаток от деления на 2 равен 0
  return number % 2 === 0;
}


// 3. Максимум из трёх
function maxOfThree(a, b, c) {
  let maxNumber = a; // предполагаем, что первое число максимальное

  // если второе больше — обновляем максимум
  if (b > maxNumber) {
    maxNumber = b;
  }

  // если третье больше — обновляем максимум
  if (c > maxNumber) {
    maxNumber = c;
  }

  return maxNumber;
}


// 4. Факториал числа
function factorial(n) {
  // по условию 0! = 1
  if (n === 0) {
    return 1;
  }

  let result = 1;

  // перемножаем все числа от 1 до n
  for (let i = 1; i <= n; i++) {
    result = result * i;
  }

  return result;
}


// 5. Обратная строка
function reverseString(str) {
  let reversedString = "";

  // идём по строке с конца и добавляем символы в новую строку
  for (let i = str.length - 1; i >= 0; i--) {
    reversedString += str[i];
  }

  return reversedString;
}


// 6. Подсчёт гласных
function countVowels(str) {
  const vowels = "aeiou";
  let vowelCount = 0;

  // переводим строку в нижний регистр, чтобы учитывать любой регистр
  const lowerCaseString = str.toLowerCase();

  for (let char of lowerCaseString) {
    if (vowels.includes(char)) {
      vowelCount++;
    }
  }

  return vowelCount;
}


// 7. Таблица умножения
function multiplicationTable(n) {
  // выводим таблицу умножения от 1 до 10
  for (let i = 1; i <= 10; i++) {
    console.log(n + " × " + i + " = " + (n * i));
  }
}


// 8. Фильтр чётных чисел
function filterEvenNumbers(arr) {
  const evenNumbers = [];

  // проверяем каждое число в массиве
  for (let number of arr) {
    if (number % 2 === 0) {
      evenNumbers.push(number);
    }
  }

  return evenNumbers;
}