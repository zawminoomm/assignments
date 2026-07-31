// Subject Marks
const math = 85;
const english = 78;
const science = 92;
const history = 74;
const computer = 88;

const numberOfSubjects = 5;
const totalPossibleMarks = 500;

// 1. Calculate Total Marks
const totalMarks = math + english + science + history + computer;

// 2. Calculate Average Marks
const averageMarks = totalMarks / numberOfSubjects;

// 3. Calculate Percentage
const percentage = (totalMarks / totalPossibleMarks) * 100;

// Display the results
console.log(`Total Marks: ${totalMarks}`);
console.log(`Average Marks: ${averageMarks.toFixed(1)}`);
console.log(`Percentage: ${percentage.toFixed(1)}%`);
