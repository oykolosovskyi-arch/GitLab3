
// Завдання 1. Арифметичні оператори

let x = 6;
let y = 15;
let z = 4;

let result = "";

result += "<p>Початкові значення: x = 6, y = 15, z = 4</p>";

// Операція 1
x += y - x++ * z;
result += `<p>1. x += y - x++ * z → x = ${x}</p>`;

// Операція 2
z = --x - y * 5;
result += `<p>2. z = --x - y * 5 → z = ${z}</p>`;

// Операція 3
y /= x + 5 % z;
result += `<p>3. y /= x + 5 % z → y = ${y}</p>`;

// Операція 4
z = x++ + y * 5;
result += `<p>4. z = x++ + y * 5 → z = ${z}</p>`;

// Операція 5
x = y - x++ * z;
result += `<p>5. x = y - x++ * z → x = ${x}</p>`;

// Підсумкові значення
result += `<hr>`;
result += `<p><b>Підсумок:</b></p>`;
result += `<p>x = ${x}</p>`;
result += `<p>y = ${y}</p>`;
result += `<p>z = ${z}</p>`;

document.getElementById("result1").innerHTML = result;

// Завдання 2

// Завдання 2. Середнє арифметичне трьох чисел

let a = prompt("Введіть перше ціле число:");
let b = prompt("Введіть друге ціле число:");
let c = prompt("Введіть третє ціле число:");

a = Number(a);
b = Number(b);
c = Number(c);

let result2 = document.getElementById("result2");

if (
    Number.isInteger(a) &&
    Number.isInteger(b) &&
    Number.isInteger(c)
) {
    let average = (a + b + c) / 3;

    result2.innerHTML = `
        <p>Перше число: ${a}</p>
        <p>Друге число: ${b}</p>
        <p>Третє число: ${c}</p>
        <p><b>Середнє арифметичне: ${average}</b></p>
    `;
} else {
    result2.innerHTML = "<p>Помилка! Введіть три цілі числа.</p>";
}

//Завдання 3

 // Завдання 3. Об'єм і площа поверхні циліндра

let radius = Number(prompt("Введіть радіус циліндра:"));
let height = Number(prompt("Введіть висоту циліндра:"));

let result3 = document.getElementById("result3");

if (
    Number.isFinite(radius) &&
    Number.isFinite(height) &&
    radius > 0 &&
    height > 0
) {
    let volume = Math.PI * radius ** 2 * height;
    let surface = 2 * Math.PI * radius * (radius + height);

    result3.innerHTML = `
        <p>Радіус циліндра: ${radius}</p>
        <p>Висота циліндра: ${height}</p>
        <p>Об'єм циліндра: <b>${volume.toFixed(2)}</b></p>
        <p>Площа поверхні: <b>${surface.toFixed(2)}</b></p>
    `;
} else {
    result3.innerHTML =
        "<p>Помилка! Радіус і висота повинні бути додатними числами.</p>";
}

//Завдання 4

// Завдання 4. Сума чисел та пошук непарних чисел

let A = Number(prompt("Введіть початок проміжку A:"));
let B = Number(prompt("Введіть кінець проміжку B:"));

let result4 = document.getElementById("result4");

if (
    Number.isInteger(A) &&
    Number.isInteger(B) &&
    A < B
) {
    let sum = 0;
    let oddNumbers = [];

    for (let i = A; i <= B; i++) {
        sum += i;

        if (i % 2 !== 0) {
            oddNumbers.push(i);
        }
    }

    result4.innerHTML = `
        <p>Проміжок: від ${A} до ${B}</p>
        <p>Сума всіх чисел: <b>${sum}</b></p>
        <p>Непарні числа: <b>${oddNumbers.join(", ")}</b></p>
    `;
} else {
    result4.innerHTML =
        "<p>Помилка! Введіть цілі числа, де A менше за B.</p>";
}

//Завдання 5

// Завдання 5. Обчислення факторіала за допомогою do-while

let N = Number(prompt("Введіть кількість товарів N:"));

let result5 = document.getElementById("result5");

if (Number.isInteger(N) && N >= 0 && N <= 170) {
    let factorial = 1;
    let i = 1;

    if (N > 0) {
        do {
            factorial *= i;
            i++;
        } while (i <= N);
    }

    result5.innerHTML = `
        <p>Кількість товарів: ${N}</p>
        <p>Кількість можливих варіантів доставки (N!): 
        <b>${factorial}</b></p>
    `;
} else {
    result5.innerHTML =
        "<p>Помилка! Введіть ціле число від 0 до 170.</p>";
}


//Завдання 6

// Завдання 6. Малювання фігур за допомогою циклів

let result6 = document.getElementById("result6");

let figures = "";

// Прямокутник
let rectangle = "";

for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 10; j++) {
        rectangle += "* ";
    }
    rectangle += "\n";
}

figures += "<h3>1. Прямокутник</h3>";
figures += `<pre>${rectangle}</pre>`;

// Прямокутний трикутник
let rightTriangle = "";

for (let i = 1; i <= 6; i++) {
    for (let j = 1; j <= i; j++) {
        rightTriangle += "* ";
    }
    rightTriangle += "\n";
}

figures += "<h3>2. Прямокутний трикутник</h3>";
figures += `<pre>${rightTriangle}</pre>`;

// Рівносторонній трикутник
let triangle = "";

for (let i = 1; i <= 6; i++) {
    for (let j = 0; j < 6 - i; j++) {
        triangle += " ";
    }

    for (let j = 0; j < 2 * i - 1; j++) {
        triangle += "*";
    }

    triangle += "\n";
}

figures += "<h3>3. Рівносторонній трикутник</h3>";
figures += `<pre>${triangle}</pre>`;

// Ромб
let rhombus = "";

for (let i = 1; i <= 5; i++) {
    for (let j = 0; j < 5 - i; j++) {
        rhombus += " ";
    }

    for (let j = 0; j < 2 * i - 1; j++) {
        rhombus += "*";
    }

    rhombus += "\n";
}

for (let i = 4; i >= 1; i--) {
    for (let j = 0; j < 5 - i; j++) {
        rhombus += " ";
    }

    for (let j = 0; j < 2 * i - 1; j++) {
        rhombus += "*";
    }

    rhombus += "\n";
}

figures += "<h3>4. Ромб</h3>";
figures += `<pre>${rhombus}</pre>`;

result6.innerHTML = figures;

//Завданян 7

// Завдання 7. Аналіз одновимірного масиву

let N7 = Number(prompt("Введіть кількість елементів масиву:"));

let result7 = document.getElementById("result7");

if (Number.isInteger(N7) && N7 > 0 && N7 <= 100) {
    let numbers = [];

    for (let i = 0; i < N7; i++) {
        let value = Number(prompt(`Введіть елемент №${i + 1}:`));

        if (!Number.isInteger(value)) {
            alert("Потрібно вводити цілі числа!");
            i--;
            continue;
        }

        numbers.push(value);
    }

    let min = Math.min(...numbers);
    let max = Math.max(...numbers);

    let sum = 0;
    let oddNumbers = [];

    for (let i = 0; i < numbers.length; i++) {
        sum += numbers[i];

        if (numbers[i] % 2 !== 0) {
            oddNumbers.push(numbers[i]);
        }
    }

    let average = sum / numbers.length;

    result7.innerHTML = `
        <p>Масив: ${numbers.join(", ")}</p>
        <p>Найменше значення: <b>${min}</b></p>
        <p>Найбільше значення: <b>${max}</b></p>
        <p>Сума елементів: <b>${sum}</b></p>
        <p>Середнє арифметичне: <b>${average}</b></p>
        <p>Непарні значення: <b>${oddNumbers.length ? oddNumbers.join(", ") : "Немає"}</b></p>
    `;
} else {
    result7.innerHTML =
        "<p>Помилка! Введіть кількість елементів від 1 до 100.</p>";
}

//Завдання

// Завдання 8. Двовимірний масив 5x5

let matrix = [];

// Створення та заповнення масиву
for (let i = 0; i < 5; i++) {
    matrix[i] = [];

    for (let j = 0; j < 5; j++) {
        matrix[i][j] = Math.floor(Math.random() * 21) - 10;
    }
}

// Виведення початкового масиву
let originalMatrix = matrix.map(row => [...row]);

// Зміна елементів головної діагоналі
for (let i = 0; i < 5; i++) {
    if (matrix[i][i] < 0) {
        matrix[i][i] = 0;
    } else if (matrix[i][i] > 0) {
        matrix[i][i] = 1;
    }
}

// Формування HTML
let result8 = document.getElementById("result8");

function displayMatrix(array) {
    return `
        <table class="matrix">
            ${array.map(row => `
                <tr>
                    ${row.map(value => `<td>${value}</td>`).join("")}
                </tr>
            `).join("")}
        </table>
    `;
}

result8.innerHTML = `
    <h3>Початковий масив:</h3>
    ${displayMatrix(originalMatrix)}

    <h3>Масив після змін:</h3>
    ${displayMatrix(matrix)}
`;

// Завдання 9. Арифметичні функції

function Add(a, b) {
    return a + b;
}

function Sub(a, b) {
    return a - b;
}

function Mul(a, b) {
    return a * b;
}

function Div(a, b) {
    if (b === 0) {
        return "Помилка: ділення на нуль неможливе!";
    }

    return a / b;
}

let number1 = Number(prompt("Введіть перше число:"));
let number2 = Number(prompt("Введіть друге число:"));

let operation = prompt(
    "Виберіть операцію:\n1 — Додавання\n2 — Віднімання\n3 — Множення\n4 — Ділення"
);

let answer;

if (Number.isFinite(number1) && Number.isFinite(number2)) {
    switch (operation) {
        case "1":
            answer = Add(number1, number2);
            break;

        case "2":
            answer = Sub(number1, number2);
            break;

        case "3":
            answer = Mul(number1, number2);
            break;

        case "4":
            answer = Div(number1, number2);
            break;

        default:
            answer = "Невідома операція!";
    }
} else {
    answer = "Помилка! Введіть коректні числа.";
}

document.getElementById("result9").innerHTML = `
    <p>Перше число: ${number1}</p>
    <p>Друге число: ${number2}</p>
    <p>Обрана операція: ${operation}</p>
    <p><b>Результат: ${answer}</b></p>
`;

// Завдання 10. Перевірка властивостей числа

function checkNumber(number) {
    let result = "";

    // Визначення знака числа
    if (number > 0) {
        result += "<p>Число додатне.</p>";
    } else if (number < 0) {
        result += "<p>Число від'ємне.</p>";
    } else {
        result += "<p>Число дорівнює нулю.</p>";
    }

    // Перевірка на просте число
    let isPrime = number > 1;

    for (let i = 2; i <= Math.sqrt(number); i++) {
        if (number % i === 0) {
            isPrime = false;
            break;
        }
    }

    result += isPrime
        ? "<p>Число просте.</p>"
        : "<p>Число не є простим.</p>";

    // Перевірка подільності
    let divisors = [2, 5, 3, 6, 9];

    for (let i = 0; i < divisors.length; i++) {
        if (number % divisors[i] === 0) {
            result += `<p>Ділиться на ${divisors[i]} без остачі.</p>`;
        } else {
            result += `<p>Не ділиться на ${divisors[i]} без остачі.</p>`;
        }
    }

    return result;
}

let number10 = Number(prompt("Введіть ціле число:"));

let result10 = document.getElementById("result10");

if (Number.isInteger(number10)) {
    result10.innerHTML = `
        <p>Введене число: <b>${number10}</b></p>
        ${checkNumber(number10)}
    `;
} else {
    result10.innerHTML = "<p>Помилка! Введіть ціле число.</p>";
}

// Завдання 11. Арифметичні операції з двома числами

let num1 = Number(prompt("Завдання 11. Введіть перше число:"));
let num2 = Number(prompt("Введіть друге число:"));

let result11 = document.getElementById("result11");

if (Number.isFinite(num1) && Number.isFinite(num2)) {
    result11.innerHTML = `
        <p>Перше число: ${num1}</p>
        <p>Друге число: ${num2}</p>
        <p>Додавання: ${num1 + num2}</p>
        <p>Віднімання: ${num1 - num2}</p>
        <p>Множення: ${num1 * num2}</p>
        <p>Ділення: ${num2 !== 0 ? num1 / num2 : "Ділення на нуль неможливе"}</p>
        <p>Остача від ділення: ${num2 !== 0 ? num1 % num2 : "Неможливо обчислити"}</p>
        <p>Піднесення до степеня: ${num1 ** num2}</p>
    `;
} else {
    result11.innerHTML = "<p>Помилка! Введіть коректні числа.</p>";
}

// Завдання 12. Малювання прямокутника за допомогою вкладених циклів

let rows = Number(prompt("Введіть висоту прямокутника:"));
let columns = Number(prompt("Введіть ширину прямокутника:"));

let result12 = document.getElementById("result12");

if (
    Number.isInteger(rows) &&
    Number.isInteger(columns) &&
    rows > 0 &&
    columns > 0 &&
    rows <= 30 &&
    columns <= 50
) {
    let rectangle = "";

    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < columns; j++) {
            rectangle += "* ";
        }

        rectangle += "\n";
    }

    result12.innerHTML = `
        <p>Висота: ${rows}, ширина: ${columns}</p>
        <pre>${rectangle}</pre>
    `;
} else {
    result12.innerHTML =
        "<p>Помилка! Введіть додатні цілі числа (висота до 30, ширина до 50).</p>";
}

// Завдання 13. Виведення масиву у зворотному порядку

let N13 = Number(prompt("Введіть кількість елементів масиву:"));

let result13 = document.getElementById("result13");

if (Number.isInteger(N13) && N13 > 0 && N13 <= 100) {
    let array13 = [];

    for (let i = 0; i < N13; i++) {
        let value = Number(prompt(`Введіть елемент №${i + 1}:`));

        if (!Number.isFinite(value)) {
            alert("Введіть коректне число!");
            i--;
            continue;
        }

        array13.push(value);
    }

    let reversedArray = [];

    for (let i = array13.length - 1; i >= 0; i--) {
        reversedArray.push(array13[i]);
    }

    result13.innerHTML = `
        <p>Початковий масив: ${array13.join(", ")}</p>
        <p>Масив у зворотному порядку:
        <b>${reversedArray.join(", ")}</b></p>
    `;
} else {
    result13.innerHTML =
        "<p>Помилка! Введіть кількість елементів від 1 до 100.</p>";
}

// Завдання 14. Обчислення середнього арифметичного за допомогою функції

function Calculate(a, b, c) {
    let average = (a + b + c) / 3;

    document.getElementById("result14").innerHTML = `
        <p>Перше число: ${a}</p>
        <p>Друге число: ${b}</p>
        <p>Третє число: ${c}</p>
        <p>Середнє арифметичне: <b>${average}</b></p>
    `;
}

let a14 = Number(prompt("Завдання 14. Введіть перше ціле число:"));
let b14 = Number(prompt("Введіть друге ціле число:"));
let c14 = Number(prompt("Введіть третє ціле число:"));

if (
    Number.isInteger(a14) &&
    Number.isInteger(b14) &&
    Number.isInteger(c14)
) {
    Calculate(a14, b14, c14);
} else {
    document.getElementById("result14").innerHTML =
        "<p>Помилка! Введіть три цілі числа.</p>";
}