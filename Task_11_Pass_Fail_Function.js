// Task 11: Student Record System — Calculate a Derived Value

function getStudentResult(name, marks) {
    if (marks >= 40) {
        return `${name} has passed the examination.`;
    } else {
        return `${name} has failed the examination.`;
    }
}

let result1 = getStudentResult("Arjun", 76);
let result2 = getStudentResult("Rahul", 35);

console.log(result1);
console.log(result2);
