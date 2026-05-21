//Task 1 — Smart Attendance Checker
//Concept:
//•	if else
//•	logical operator
//•	function
   if (attendancePercentage >= 75 && feePaid === true) {
        console.log("Allowed for Exam");
    } 
    else if (attendancePercentage < 60 && feePaid === true) {
        console.log("Low Attendance");
    } 
    else {
        console.log("not allowed");
    }

// Function Call
checkAttendance(80, true);
checkAttendance(60, true);
checkAttendance(85, false);

_________________________________________________________________________________________________________________________________

//Task 2 — Mobile Password Strength Checker
//Concept:
//•	string
//•	conditions
//Requirement:
//Check password:
//•	minimum 8 characters
//•	should contain number
//•	should contain uppercase

function checkPassword(password) {

    let hasMinLength = password.length >= 8;
    let hasNumber = /[0-9]/.test(password);
    let hasUppercase = /[A-Z]/.test(password);

    if (hasMinLength && hasNumber && hasUppercase) {
        console.log("Strong Password");
    } else {
        console.log("Weak Password");
    }
}

checkPassword("ABC12345");
checkPassword("hello");
checkPassword("Password");

_________________________________________________________________________________________________________________________________

//Task 3 — Find Second Largest Number
//Concept:
//•	loop
//•	conditions
//•	variables
//Input:
//[10,50,80,20,90,70]
//Output:
//80

let numbers = [10, 50, 80, 20, 90, 70];

let largest = 0;
let secondLargest = 0;

for (let i = 0; i < numbers.length; i++) {

    if (numbers[i] > largest) {
        secondLargest = largest;
        largest = numbers[i];
    } 
    else if (numbers[i] > secondLargest && numbers[i] !== largest) {
        secondLargest = numbers[i];
    }
}

console.log(secondLargest);

_________________________________________________________________________________________________________________________________

//Task 4 — Bus Seat Booking System
//Concept://
//•	array
//•	loop
//•	conditions
//Requirement:
//Create 10 seats.
//If seat booked:
//Seat Already Booked
//Else:
//Seat Booked Successfully


let seats = Array(10).fill(false);

// Function to book a seat
function bookSeat(seatNumber) {

    // Check valid seat number
    if (seatNumber < 1 || seatNumber > 10) {
        console.log("Invalid Seat Number");
        return;
    }

    // Check if already booked
    if (seats[seatNumber - 1] === true) {
        console.log("Seat Already Booked");
    } 
    else {
        seats[seatNumber - 1] = true;
        console.log("Seat Booked Successfully");
    }
}

// Example usage
bookSeat(3);
bookSeat(3);
bookSeat(7);

_________________________________________________________________________________________________________________________________
//Task 5 — ATM Cash Withdraw Logic
//Concept:
//•	function
//•	return
//•	conditions
//Rules:
//•	balance = 10000
//•	user cannot withdraw more than balance
//•	minimum balance should maintain 1000
//Example:
//Withdraw:
//9500
//Output:
//Insufficient Balance


let balance = 10000;

function withdraw(amount) {

    if (amount <= 0) {
        return "Invalid Amount";
    }

    // If withdrawal is more than balance
    if (amount > balance) {
        return "Insufficient Balance";
    }

    // Minimum balance rule
    if (balance - amount < 1000) {
        return "Cannot withdraw. Minimum balance of 1000 must be maintained";
    }

    // Deduct amount
    balance = balance - amount;

    return `Withdrawal Successful. Remaining Balance: ${balance}`;
}

// Test case
console.log(withdraw(9500));



_________________________________________________________________________________________________________________________________

//Task 6 — Product Search Engine
//Concept:
//•	array
//•	for of
//•	string methods
//Requirement:
//Search product from array.
//Example:
//["iphone","samsung","realme","oppo"]
//Search:
//realme
//Output:
//Product Found

let arra = [ "iphone","samsung","realme","oppo"]

let search = "realme";
let found = false;

for (let product of products) {

    if (product.toLowerCase() === search.toLowerCase()) {
        found = true;
        break;
    }
}

if (found) {
    console.log("Product Found");
} else {
    console.log("Product Not Found");
}
_________________________________________________________________________________________________________________________________
//Task 7 — Voting Eligibility System
//Concept:
//•	nested if
//•	logical operators
//Rules:
//Person can vote only if:
//•	age >= 18
//•	has voter id
//•	citizenship = Indian

let age = 20;
let hasVoterId = true;
let citizenship = "Indian";

if (age >= 18) {

    if (hasVoterId) {

        if (citizenship === "Indian") {
            console.log("Eligible to Vote");
        } 
        else {
            console.log("Not Eligible: Must be Indian citizen");
        }

    } 
    else {
        console.log("Not Eligible: Voter ID required");
    }

} 
else {
    console.log("Not Eligible: Age must be 18 or above");
}
__________________________________________________________________________________________________________________________________________
//Task 8 — Online Food Order Bill
//Concept:
//•	function
//•	parameters
//•	arithmetic operators
//Requirement:
//Calculate:
//•	food price
//•	GST
//•	delivery charge
//•	discount


function calculateBill(foodPrice) {

    let gst = foodPrice * 0.05;        // 5% GST
    let delivery = 50;                 // fixed charge
    let discount = foodPrice * 0.10;   // 10% discount

    let total = foodPrice + gst + delivery - discount;

    return total;
}

// Example
console.log(calculateBill(500));

_________________________________________________________________________________________________________________________________

//Task 9 — Reverse Word Without reverse()
//Concept:
//•	loop
//•	string
//Input:
//javascript
//Output:
//tpircsavaj

let word = "javascript";
let reversed = "";

for (let i = word.length - 1; i >= 0; i--) {
    reversed = reversed + word[i];
}

console.log(reversed);

_____________________________________________________________________________________________________________________________________

//Task 10 — Mini Instagram Like System
//Concept:
//•	variable
//•	function
//•	ternary operator
//Requirement:
//When user clicks like:
//Liked ❤️
//Else:
//Like 🤍
//Also maintain total likes count.

let liked = false;
let totalLikes = 0;

function likePost() {

    liked = !liked; // toggle like/unlike

    // update total likes
    totalLikes = liked ? totalLikes + 1 : totalLikes - 1;

    // display status using ternary operator
    let status = liked ? "Liked ❤️" : "Like 🤍";

    console.log(status);
    console.log("Total Likes:", totalLikes);
}

// Example usage
likePost(); // Like
likePost(); // Unlike
likePost(); // Like
