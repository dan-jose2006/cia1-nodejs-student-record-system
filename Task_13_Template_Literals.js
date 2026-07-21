// Task 13: Student Record System — Format Output with Template Literals

const studentDetails = {
    name: "Dan Abraham Jose",
    registrationNumber: 2463017,
    course: "B.Tech AI and ML",
    semester: 5,
    marks: 89
};

const studentSummary = `
Student Record Summary
----------------------
Name                : ${studentDetails.name}
Registration Number : ${studentDetails.registrationNumber}
Course              : ${studentDetails.course}
Semester            : ${studentDetails.semester}
Marks               : ${studentDetails.marks}
`;

console.log(studentSummary);
