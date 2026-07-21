// Task 8: Student Record System — Add & Find

const studentList = [
    { id: 101, name: "Arjun", marks: 82 },
    { id: 102, name: "Meera", marks: 91 },
    { id: 103, name: "Rahul", marks: 75 },
    { id: 104, name: "Anjali", marks: 88 }
];

studentList.push({
    id: 105,
    name: "David",
    marks: 95
});

console.log("Student list after adding a new student:");

for (let student of studentList) {
    console.log(
        `ID: ${student.id}, Name: ${student.name}, Marks: ${student.marks}`
    );
}

let highestScorer = studentList[0];

for (let i = 1; i < studentList.length; i++) {
    if (studentList[i].marks > highestScorer.marks) {
        highestScorer = studentList[i];
    }
}

console.log("\nStudent with the highest marks:");
console.log("ID:", highestScorer.id);
console.log("Name:", highestScorer.name);
console.log("Marks:", highestScorer.marks);
