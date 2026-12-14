
// Student Management Application

console.log("================================");
console.log("     STUDENT MANAGEMENT APP");
console.log("================================");

// Student Information
const student = {
    id: 102,
    name: "Sara Khan",
    course: "Computer Science",
    semester: 6
};

// Function to display student information
function displayStudent(student) {
    console.log("Student ID: " + student.id);
    console.log("Student Name: " + student.name);
    console.log("Course: " + student.course);
    console.log("Semester: " + student.semester);
}

// Display Student Information
displayStudent(student);

console.log("================================");
console.log("Application executed successfully!");
