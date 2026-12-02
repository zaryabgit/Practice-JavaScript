// Problem No:(1) Write a JavaScript program to swap the values of two variables without using a third variable.

let a = 15;
let b = 100;

//Swap values without using third variable;

// Array Destructuring (Recommended);

[a, b] = [b, a];
console.log("a = ", a); // a = 100;
console.log("b = ", b); // b = 15;

// Addition and Subtraction (Numbers Only);

a = a + b; // a = 15 + 100 = 115;
b = a - b; // b = 115 - 100 = 15;
a = a - b; // a = 115 - 15 = 100; 

console.log("a = ", a); // a = 100;
console.log("a = ", a); // b = 15;

// Problem No:(2) What will be the output of the following code? Explain why.

var x = 10; // Declared and Assigned the value var x = 10;
var x = 20; // Redeclared and Reassigned the value var x = 20;

let y = 30; // Assigned the value let y = 30;
y = 40; // Reassigned the y value y = 40;

console.log(x); // 20;
console.log(y); // 40;

// Problem No:(3) Write a program to find the largest number in an array without using the built-in `Math.max()` method.

// let numbers = [10, 45, -23, 89, 12];
// Expected Output = 89;
let largest = numbers[0];
for(let i = 1; i < numbers.length; i++){
    if(numbers[i] > largest){
        largest = numbers[i];
    }
}

console.log(largest); // 89;

// Problem No:(4) Write a program to reverse an array without using the built-in `reverse()` method.

let fruits = ["Apple", "Banana", "Mango", "Orange"];
// Expected Output:- reversed = 
let reversed = [];
for(let i = fruits.length - 1; i >= 0; i--) {
    reversed[reversed.length] = fruits[i];
}

console.log(reversed); // [ "Orange", "Mango", "Banana", "Apple"];

// Problem No:(5) Write a program to identify duplicate elements in an array.

let numbers = [1, 2, 3, 4, 2, 5, 3, 6];
// Expected Outpu:- [2,3];
let duplicates = [];

for (let i = 0; i < numbers.length; i++) {
    let currentNum = numbers[i];
    let count = 0;
    for (let j = 0; j < numbers.length; j++) {
        if (numbers[j] === currentNum) {
            count++;
        }
    }
    if (count > 1) {
        let alreadyAdded = false;

        for (let k = 0; k < numbers.length; k++) {
            if (duplicates[k] === currentNum) {
                alreadyAdded = true;
                break;
            }
        }
        if (!alreadyAdded) {
            duplicates[duplicates.length] = currentNum;
        }
    }
}

console.log(duplicates);

// Problem No:(6) Consider the following object:

let student = {
    name: "Rahul",
    age: 22,
    marks: 85,
    city: "Guwahati"
};

// Write a program to:

// - Print the student's name and city.
// - Update the student's marks to 95.
// - Add a new property called `course` with value `"JavaScript"`.
// - Delete the `age` property.

console.log(student.name, " ", student.city);
student.marks = 95;
student.course = "JavaScript";
delete student.age;

console.log(student); // To display updated marks, new property course and removal of age property;

// Problem No:(7) Given the following product object, calculate the total price of all products.

let cart = {
    product1: 500,
    product2: 300,
    product3: 200
};

// Expected output: 1000

// let total = cart.product1 + cart.product2 + cart.product3;
// console.log(total);

let total = 0;

for (let product in cart) {
    total = total + cart[product];
}

console.log(total);

// Problem No:(8) Write a function that accepts a number and checks whether it is even or odd.

function checkNumber(num) {
    if (num % 2 === 0) {
        console.log("Even");
    }
    else {
        console.log("Odd");
    }
}

checkNumber(10); // Even
checkNumber(7);  // Odd

// Problem No:(9) Write a function to calculate the factorial of a given number.

function factorial(num) {
    let result = 1;
    for (let i = 1; i <= num; i++){
        result *= i;
    }
    return result;
}

factorial(5); // Expected output: 120

// Problem No:(10) Write a function that accepts an array of numbers and returns the second-largest distinct number.

// findSecondLargest([10, 5, 20, 8, 15]);

function findSecondLargest(arr) {
    let first = -Infinity;
    let second = -Infinity;
    
    for (let num of arr) {
        if (num > first) {
            second = first;
            first = num;
        } else if (num > second && num < first) {
            second = num;
        }
    }
    
    return second === -Infinity ? null : second;
}

const arr = [10, 5, 20, 8, 15];
console.log(findSecondLargest(arr));

// Expected output: 15

// // function, button text para change and css property;
// function changeHtml() {
//     document.getElementById('demo').innerHTML = "Paragrph changed";
//     document.getElementById('demo').style.fontSize = "35px";
//     document.getElementById('demo').style.color = "blue";
//     document.getElementById('demo').style.fontFamily = "Times Roman";
// }

// Challenge: Prevent Form Submission
// Question: Create a simple login form with an email and password field.

// Requirements:
// 1. If the email or password is empty, prevent the form from submitting.
// 2. Show an alert saying "Please fill in all fields!".
// 3. If both fields are filled, show an alert saying "Form submitted successfully!".
// 4. The page should not reload in either case.

function onSubmit(){
    let username = document.getElementById('email')
    let password = document.getElementById('password')
    if((username.value || password.value) === "") {
       return alert('Please fill in all fields');
    }
    else if ((username.value && password.value) !== "") {
        return alert("Form submitted successfully");
    };
}

// Challenge 2: Dynamic list with delete functionality

// Requirements:
// 1. User enters a task in an input field.
// 2. Clicking Add creates a new <li> dynamically.
// 3. Each task should have a Delete button.
// 4. Clicking Delete removes only that particular task.
// 5. Empty tasks should not be added.
// 6. Pressing Enter should also add a task without reloading the page.

const input = document.getElementById("itemInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("itemList");

function addItem(){
    let text = input.value.trim();
    // if(!text) return;

    const li = document.createElement("li");
    li.textContent = text;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = `Delete`;
    deleteBtn.className = `delete-btn`;

    deleteBtn.addEventListener('click', () =>{
        li.remove();
    });

    li.appendChild(deleteBtn);
    list.appendChild(li);

    input.value = '';
    input.focus();
};

addBtn.addEventListener('click', addItem);
input.addEventListener('keypress', (e) =>{
    if (e.key === 'Enter') addItem();
});


// Challenge 3: Select All checkbox

// Task: Create a list of five checkboxes and one master checkbox.

// Requirements:
// 1. Clicking Select All should select all five checkboxes.
// 2. Unchecking Select All should uncheck all five.
// 3. If the user manually unchecks any one checkbox, Select All should become unchecked.
// 4. If all five are manually selected, Select All should become checked.

const selectAll = document.getElementById("selectAll");
const items = document.querySelectorAll(".item");

selectAll.addEventListener("change", () => {
    items.forEach((item) => (item.checked = selectAll.checked))
});

items.forEach((item) => {
    item.addEventListener("change", () => {
        if(![...items].every((i) => i.checked)){
            selectAll.checked = false;
        };
    });
});

// get higher salary 
const employees = [
  { name: "Rahul", salary: 25000 },
  { name: "Amit", salary: 45000 },
  { name: "Priya", salary: 35000 },
  { name: "Rohit", salary: 55000 }
];

// reduce method
const maxSalary = employees.reduce((max, employee) => 
    employee.salary > max.salary ? employee : max );
console.log(maxSalary);

// for loop method
let highestSalary = employees[0];

for (let i = 1; i < employees.length; i++) {
    if(employees[i].salary > highestSalary.salary) {
      highestSalary = employees[i];
    };
};
console.log(highestSalary);

// Merging two objects;
const personalDetails = {
  name: "Rahul",
  age: 25
};

const professionalDetails = {
  designation: "Developer",
  salary: 35000
};
// Rest parameter method
const merged = {...personalDetails,...professionalDetails};
console.log(merged);

// Object.assign method
const id = Object.assign({}, personalDetails, professionalDetails);
console.log(id);

// function method
function mergeObjects(obj1, obj2) {
  const result = {};
  for (let key in obj1) {
    result[key] = obj1[key];
  }
  for (let key in obj2) {
    result[key] = obj2[key];
  }
  return result;
}
const employee = mergeObjects(personalDetails, professionalDetails);
console.log(employee);

