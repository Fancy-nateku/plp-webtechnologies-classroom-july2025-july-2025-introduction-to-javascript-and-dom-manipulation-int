// Part 1: Mastering JavaScript Basics - Variables, Conditionals, and Input
// Declare variables to interact with DOM elements
let userNumber = document.getElementById("userNumber");
let checkBtn = document.getElementById("checkBtn");
let output = document.getElementById("output");

// Function to check number and apply conditional logic
function checkNumberInput() {
  let num = parseInt(userNumber.value) || 0; // Convert to integer, default to 0 if invalid
  if (num > 0) {
    output.textContent = `${num} is positive!`;
    output.style.color = "green";
  } else if (num < 0) {
    output.textContent = `${num} is negative!`;
    output.style.color = "red";
  } else {
    output.textContent = `${num} is zero!`;
    output.style.color = "orange";
  }
}
checkBtn.addEventListener("click", checkNumberInput);

// Part 2: JavaScript Functions - Reusability
// Function 1: Calculate the average of an array of numbers
function calculateAverage(arr) {
  if (arr.length === 0) return 0;
  return arr.reduce((sum, val) => sum + val, 0) / arr.length;
}
console.log(
  `Average of [10, 20, 30, 40]: ${calculateAverage([10, 20, 30, 40])}`
); // Output: 25

// Function 2: Generate a personalized message
function createMessage(name, age) {
  return `Hello ${name}, you are ${age} years old. Welcome!`;
}
console.log(createMessage("Joel", 25)); // Output: Hello Joel, you are 25 years old. Welcome!

// Part 3: JavaScript Loops - Repetition
let dynamicList = document.getElementById("dynamicList");
let addBtn = document.getElementById("addBtn");

// Loop 1: Create a countdown using a for loop
for (let i = 3; i >= 1; i--) {
  console.log(`Countdown: ${i}`);
}
console.log("Go!");

// Loop 2: Populate list with initial items using forEach
const initialItems = ["Apple", "Banana", "Orange"];
initialItems.forEach((item) => {
  let li = document.createElement("li");
  li.textContent = item;
  dynamicList.appendChild(li);
});

// Part 4: Mastering the DOM - Interactivity
// DOM Interaction 1: Add random item to list
function addRandomItem() {
  const items = ["Book", "Pen", "Notebook"];
  let li = document.createElement("li");
  li.textContent = items[Math.floor(Math.random() * items.length)];
  dynamicList.appendChild(li);
}
addBtn.addEventListener("click", addRandomItem);

// DOM Interaction 2: Toggle visibility of content
let toggleContent = document.getElementById("toggleContent");
let toggleBtn = document.getElementById("toggleBtn");
let isVisible = true;

function toggleVisibility() {
  isVisible = !isVisible;
  toggleContent.style.display = isVisible ? "block" : "none";
  toggleBtn.textContent = isVisible ? "Hide Text" : "Show Text";
}
toggleBtn.addEventListener("click", toggleVisibility);

// DOM Interaction 3: Change footer color on click
let footer = document.querySelector("footer");
footer.addEventListener("click", () => {
  footer.style.backgroundColor =
    footer.style.backgroundColor === "purple" ? "#2c3e50" : "purple";
});
