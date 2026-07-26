
//Q3

const studentGrades = new Map();

// 1. Add a grade for a student
function addGrade(name, score) {
  if (studentGrades.has(name)) {
    studentGrades.get(name).push(score);
  } else {
    studentGrades.set(name, [score]);
  }
}

// 2. Get average score of a student
function getAverage(name) {
  if (!studentGrades.has(name)) {
    return "Not found";
  }
  const scores = studentGrades.get(name);
  let sum = 0;
  scores.forEach(score => {
    sum += score;
  });
  return sum / scores.length;
}

// 3. Get the student with the highest average
function getTopper() {
  let topper = null;
  let highestAverage = -Infinity;
  studentGrades.forEach((scores, name) => {
    let sum = 0;
    scores.forEach(score => {
      sum += score;
    });
    const average = sum / scores.length;
    if (average > highestAverage) {
      highestAverage = average;
      topper = name;
    }
  });
  return topper;
}

// Example 
-
addGrade("Vidhi", 90);
addGrade("Vidhi", 80);

addGrade("Aman", 95);
addGrade("Aman", 85);

addGrade("Riya", 100);
addGrade("Riya", 98);

console.log(studentGrades);

console.log("Vidhi Average:", getAverage("Vidhi")); // 85
console.log("Aman Average:", getAverage("Aman"));   // 90
console.log("Riya Average:", getAverage("Riya"));   // 99
console.log("Rahul Average:", getAverage("Rahul")); // Not found

console.log("Topper:", getTopper()); // Riya