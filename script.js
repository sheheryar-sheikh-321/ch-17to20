// Question No 1

    var arr = [];

 // Question No 2

    var matrix = [
  [0, 1, 2, 3],
  [1, 0, 1, 2],
  [2, 1, 0, 1]
];

for (var i = 0; i < matrix.length; i++) {
  for (var j = 0; j < matrix[i].length; j++) {
    document.write(matrix[i][j] + " ");
  }
  document.write("<br>");
}

// Question No 3

    for (var i = 1; i <= 10; i++) {
  document.write(i + "<br>");
}

    // Question No 4

  // Take input from user
  var tableNumber = prompt("Enter a number to show its multiplication table");
  var tableLength = prompt("Enter length multiplication table");

  document.write("<h3>Multiplication table of " + tableNumber + "</h3>");
  document.write("<h4>Length " + tableLength + "</h4><br>");

  // for loop to print table
  for (var i = 1; i <= tableLength; i++) {
    document.write(tableNumber + " x " + i + " = " + (tableNumber * i) + "<br>");
  }

// Question No 5

    var fruits = ["apple", "banana", "mango", "orange", "strawberry"];

// Print array items
for (var i = 0; i < fruits.length; i++) {
  document.write(fruits[i] + "<br>");
}

document.write("<br>");

// Print index with element
for (var i = 0; i < fruits.length; i++) {
  document.write("Element at index " + i + " is " + fruits[i] + "<br>");
}

    // Question No 6

// a. Counting
document.write("<b>Counting:</b><br>");
for (var i = 1; i <= 15; i++) {
  document.write(i + ", ");
}

document.write("<br><br>");

// b. Reverse counting
document.write("<b>Reverse counting:</b><br>");
for (var i = 10; i >= 1; i--) {
  document.write(i + ", ");
}

document.write("<br><br>");

// c. Even
document.write("<b>Even:</b><br>");
for (var i = 0; i <= 20; i += 2) {
  document.write(i + ", ");
}

document.write("<br><br>");

// d. Odd
document.write("<b>Odd:</b><br>");
for (var i = 1; i <= 19; i += 2) {
  document.write(i + ", ");
}

document.write("<br><br>");

// e. Series
document.write("<b>Series:</b><br>");
for (var i = 2; i <= 20; i += 2) {
  document.write(i + "k, ");
}

  // Question No 7

    function searchItem() {
        var A = ["cake", "apple pie", "cookie", "chips", "patties"];
        var userInput = document.getElementById("searchItem").value.toLowerCase();
        var result = document.getElementById("result");

        if (A.includes(userInput)) {
            result.innerHTML = userInput + " is found in the list.";
        } else {
            result.innerHTML = userInput + " is not found in the list.";
        }
    }


     // Question No 8

    var numbers = [24, 53, 78, 91, 12];
    var largest = numbers[0];

    for (var i = 1; i < numbers.length; i++) {
        if (numbers[i] > largest) {
            largest = numbers[i];
        }
    }

    document.write("Array items: " + numbers + "<br>");
    document.write("The largest number is " + largest);

    // Question No 9

    var A = [24, 53, 78, 91, 12];
var smallest = A[0];

for (var i = 1; i < A.length; i++) {
    if (A[i] < smallest) {
        smallest = A[i];
    }
}

document.write("Array items: " + A + "<br>");
document.write("The smallest number is " + smallest);

// Question No 10

for (var i = 5; i <= 100; i += 5) {
    document.write(i + ", ");
}