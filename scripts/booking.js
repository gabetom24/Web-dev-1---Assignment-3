/********* create variables *********/
// useful variables might be: the cost per day, the number of days selected, and elements on the screen that will be clicked or will need to be modified.
// Do any of these variables need to be initialized when the page is loaded?
// When do they need to be reset or updated?

let dailyRate = 35;
let dayCounter = 0;

const fullButton = document.getElementById("full");
const halfButton = document.getElementById("half");
const clearButton = document.getElementById("clear-button");
const costDisplay = document.getElementById("calculated-cost");
const days = document.querySelectorAll(".day-selector li");

/********* colour change days of week *********/
// when the day buttons are clicked, we will apply the "clicked" class to that element, and update any other relevant variables. Then, we can recalculate the total cost.
// added challenge: don't update the dayCounter if the same day is clicked more than once. hint: .classList.contains() might be helpful here!

for (let i = 0; i < days.length; i++) {
  days[i].addEventListener("click", dayClicked);
}

function dayClicked(event) {
  let day = event.target;
  if (!day.classList.contains("clicked")) {
    day.classList.add("clicked");
    dayCounter = dayCounter + 1;
    calculate();
  }
}

/********* clear days *********/
// when the clear-button is clicked, the "clicked" class is removed from all days, any other relevant variables are reset, and the calculated cost is set to 0.
clearButton.addEventListener("click", clearDays);

function clearDays() {
  for (let i = 0; i < days.length; i++) {
    days[i].classList.remove("clicked");
  }
  dayCounter = 0;
  calculate();
}
/********* change rate *********/
// when the half-day button is clicked, set the daily rate to $20, add the "clicked" class to the "half" element, remove it from the "full" element, and recalculate the total cost.
halfButton.addEventListener("click", halfRate);

function halfRate() {
  dailyRate = 20;
  halfButton.classList.add("clicked");
  fullButton.classList.remove("clicked");
  calculate();
}
// when the full-day button is clicked, the daily rate is set back to $35, the clicked class is added to "full" and removed from "half", and the total cost is recalculated.

fullButton.addEventListener("click", fullRate);

function fullRate() {
  dailyRate = 35;
  fullButton.classList.add("clicked");
  halfButton.classList.remove("clicked");
  calculate();
}
/********* calculate *********/
// when a calculation is needed, set the innerHTML of the calculated-cost element to the appropriate value

function calculate() {
  costDisplay.innerHTML = dayCounter * dailyRate;
}
