  // 1. Positive ya Negative number check
  var number = prompt("Ek number enter karo:");

  if (number > 0) {
    document.write("Number positive hai<br><br>");
  } else if (number < 0) {
    document.write("Number negative hai<br><br>");
  } else {
    document.write("Number zero hai<br><br>");
  }

  // 2. Voter eligibility check
  var age = prompt("Apni age enter karo:");

  if (age >= 18) {
    document.write("Aap voter ban sakte ho<br><br>");
  } else {
    document.write("Aap voter nahi ban sakte<br><br>");
  }

  // 3. Password match check
  var password1 = prompt("Password enter karo:");
  var password2 = prompt("Password dobara enter karo:");

  if (password1 === password2) {
    document.write("Correct<br><br>");
  } else {
    document.write("Incorrect<br><br>");
  }

  // 4. Marks aur Grade check
  var marks = prompt("Apne marks enter karo:");

  if (marks >= 80) {
    document.write("Grade A<br><br>");
  } else {
    document.write("Grade A nahi hai<br><br>");
  }

  // 5. Temperature check
  var temperature = prompt("Temperature enter karo:");

  if (temperature > 35) {
    document.write("Garmi zyada hai<br><br>");
  } else {
    document.write("Temperature normal hai<br><br>");
  }

  // 6. Name check
  var name = prompt("Apna naam enter karo:");

  if (name === "Ahmed") {
    document.write("Welcome Ahmed<br><br>");
  } else {
    document.write("Welcome user<br><br>");
  }