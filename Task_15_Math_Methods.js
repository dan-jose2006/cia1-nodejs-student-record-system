// Task 15: Student Record System — Apply a Math Method

const marks = [78.6, 85.3, 91.8, 88.4];

console.log("Rounded Marks:");

for (let mark of marks) {
    console.log(`${mark} rounded to ${Math.round(mark)}`);
}

const highestMark = Math.max(...marks);

console.log("\nHighest Mark:", highestMark);
console.log("Rounded Highest Mark:", Math.round(highestMark));
