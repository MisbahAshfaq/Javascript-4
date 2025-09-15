// --------------------------(Chapter 17-20 : Arrays and loops)---------------------------------------------

// Q1
var matrix = [[], [], []];

// Q2
var multiarray = [3];

var matrix1 = [0, 1, 2, 3];
var matrix2 = [1, 0, 1, 2];
var matrix3 = [2, 1, 0, 1];

document.write(matrix1 + "<br>");
document.write(matrix2 + "<br>");
document.write(matrix3 + "<br>");
document.write("<br>");
// Q3
for (var i = 1; i <= 10; i++) {
  document.write(i, "<br>");
}

 // Q4
var table = +prompt("Enter a number to show its multiplication table:");
var tableRange = +prompt("Enter length of multiplication table:");

document.write("<h3>Multiplication table of " + table + "</h3>");
document.write("<h3>Length " + tableRange + "<br><br></h3>");

for (var i = 1; i <= tableRange; i++) {
    document.write(table + " x " + i + " = " + table * i + "<br>");
}
document.write("<br>");

// Q5
 var fruits = ["apple", "banana", "mango", "orange", "strawberry"];

    for (var i = 0; i < fruits.length; i++) {
      document.write(fruits[i] + "<br>");
    }

    document.write("<br>");

    for (var i = 0; i < fruits.length; i++) {
      document.write("Element at index " + i + " is " + fruits[i] + "<br>");
    }

// Q6
document.write("<h3>Counting:</h3>");

for (var i = 1; i <= 15; i++){
    document.write(i, ",");
}

document.write("<h3>Reverse counting:</h3>");

for (var i = 10; i >= 1; i--) {
  document.write(i, ",");
}

document.write("<h3>Even:</h3>");
document.write("0,2,4,6,8,10,12,14,16,18,20<br>");

document.write("<h3>Odd:</h3>");
document.write("1,3,5,7,9,11,13,15,17,19<br>");

document.write("<h3>Series:</h3>");
document.write("2K,4K,6K,8K,10K,12K,14K,18K,20K<br> <br>");

// Q7
  var A = ["cake", "apple pie", "cookie", "chips", "patties"];

    var userInput = prompt("Welcome to ABC Bakery. What do you want to order sir/ma'am?");

    var found = false;

    for (var i = 0; i < A.length; i++) {
      if (A[i].toLowerCase() === userInput.toLowerCase()) {
        document.write(userInput + " is available at index " + i + " in our bakery <br> <br>");
        found = true;
        break;
      }
    }

    if (!found) {
      document.write("We are sorry. " + userInput + " is not available in our bakery <br> <br>");
    }

// Q8
    var A = [24, 53, 78, 91, 12];

    document.write("Array items: " + A + "<br>");

    var largest = A[0];   

    for (var i = 1; i < A.length; i++) {
      if (A[i] > largest) {
        largest = A[i];   
      }
    }

    document.write("The largest number is " + largest + "<br> <br>");

// Q9
var A = [24, 53, 78, 91, 12];

    document.write("Array items: " + A + "<br>");

    var smallest = A[0];

    for (var i = 1; i < A.length; i++) {
      if (A[i] < smallest) {
        smallest = A[i];
      }
    }

    document.write("The smallest number is " + smallest +"<br><br>");

// ---------------------------------------(Chapter 21: String Method)--------------------------------------------------

// Q1
  var firstName = prompt("Enter your first name:");
    var lastName = prompt("Enter your last name:");

    var fullName = firstName + " " + lastName;

    document.write("Welcome ! " + fullName + " on our website.<br><br>");

// Q2
 var userInput = prompt("Your favourite phone model is ");

document.write("My favorite phone model is: " + userInput + "<br> Length of String:" + userInput.length);
