// Task 6: Student Record System — Iterate Over Records

const students = [
    { id: 101, name: "Arjun", course: "AIML", marks: 82 },
    { id: 102, name: "Meera", course: "CSE", marks: 91 },
    { id: 103, name: "Rahul", course: "AIML", marks: 75 },
    { id: 104, name: "Anjali", course: "CSE", marks: 88 }
];

for (let i = 0; i < students.length; i++) {
    console.log(`Student ${i + 1}`);
    console.log("ID:", students[i].id);
    console.log("Name:", students[i].name);
    console.log("Course:", students[i].course);
    console.log("Marks:", students[i].marks);
    console.log("--------------------");
}
